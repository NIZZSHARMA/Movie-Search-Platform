using System.Globalization;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MovieSearch.Api.Dtos;
using MovieSearch.Api.Repositories;
using System.Text.Json;

namespace MovieSearch.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/search")]
public class SearchController : ControllerBase
{
    private readonly ISearchRepository _search;
private readonly IUserRepository _users;
private readonly ISearchHistoryRepository _history;

public SearchController(
    ISearchRepository search,
    IUserRepository users,
    ISearchHistoryRepository history)
{
    _search = search;
    _users = users;
    _history = history;
}

    [HttpGet("titles")]
    public Task<IActionResult> SearchTitles(
        [FromQuery] string? query,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        CancellationToken cancellationToken = default)
    {
        return ExecuteSearchAsync(
            "titles", query, null, null, null, null,
            page, pageSize, cancellationToken);
    }

    [HttpGet("persons")]
    public Task<IActionResult> SearchPersons(
        [FromQuery] string? query,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        CancellationToken cancellationToken = default)
    {
        return ExecuteSearchAsync(
            "persons", query, null, null, null, null,
            page, pageSize, cancellationToken);
    }

    [HttpGet("structured")]
    public Task<IActionResult> SearchStructured(
        [FromQuery] string? title,
        [FromQuery] string? plot,
        [FromQuery] string? character,
        [FromQuery] string? personName,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        CancellationToken cancellationToken = default)
    {
        return ExecuteSearchAsync(
            "structured", null, title, plot, character, personName,
            page, pageSize, cancellationToken);
    }
    [HttpGet("exact-match")]
public Task<IActionResult> SearchExactMatch(
    [FromQuery] string? query,
    [FromQuery] int page = 1,
    [FromQuery] int pageSize = 10,
    CancellationToken cancellationToken = default)
{
    return ExecuteSearchAsync(
        "exact-match", query, null, null, null, null,
        page, pageSize, cancellationToken);
}

[HttpGet("best-match")]
public Task<IActionResult> SearchBestMatch(
    [FromQuery] string? query,
    [FromQuery] int page = 1,
    [FromQuery] int pageSize = 10,
    CancellationToken cancellationToken = default)
{
    return ExecuteSearchAsync(
        "best-match", query, null, null, null, null,
        page, pageSize, cancellationToken);
}
    [HttpGet("word-to-words")]
public async Task<IActionResult> SearchWordToWords(
    [FromQuery] string? query,
    [FromQuery] int limit = 10,
    CancellationToken cancellationToken = default)
{
    if (!long.TryParse(
        User.FindFirst("sub")?.Value,
        NumberStyles.None,
        CultureInfo.InvariantCulture,
        out var userId))
    {
        return Unauthorized();
    }

    if (string.IsNullOrWhiteSpace(query))
    {
        return BadRequest(new
        {
            message = "Search text is required."
        });
    }

    if (limit < 1 || limit > 100)
    {
        return BadRequest(new
        {
            message = "Limit must be between 1 and 100."
        });
    }

    if (await _users.GetByIdAsync(
        userId, cancellationToken) is null)
    {
        return Unauthorized();
    }

    var words = query.Split(
        ' ', StringSplitOptions.RemoveEmptyEntries);

    var results = await _search.SearchWordToWordsAsync(
    words, limit, cancellationToken);

var queryText = JsonSerializer.Serialize(new
{
    search_type = "word-to-words",
    query = query.Trim()
});

await _history.AddAsync(
    userId, queryText, cancellationToken);

return Ok(results);
}
    private async Task<IActionResult> ExecuteSearchAsync(
        string kind,
        string? query,
        string? title,
        string? plot,
        string? character,
        string? personName,
        int page,
        int pageSize,
        CancellationToken cancellationToken)
    {
        if (!long.TryParse(
            User.FindFirst("sub")?.Value,
            NumberStyles.None,
            CultureInfo.InvariantCulture,
            out var userId))
        {
            return Unauthorized();
        }

        query = query?.Trim() ?? "";
        title = title?.Trim() ?? "";
        plot = plot?.Trim() ?? "";
        character = character?.Trim() ?? "";
        personName = personName?.Trim() ?? "";

        if (kind != "structured" && query.Length == 0)
        {
            return BadRequest(new
            {
                message = "Search text is required."
            });
        }

        if (kind == "structured"
            && title.Length == 0
            && plot.Length == 0
            && character.Length == 0
            && personName.Length == 0)
        {
            return BadRequest(new
            {
                message = "At least one search field is required."
            });
        }

        if (page < 1)
        {
            return BadRequest(new
            {
                message = "Page must be at least 1."
            });
        }

        if (pageSize < 1 || pageSize > 100)
        {
            pageSize = 10;
        }

        var offset = ((long)page - 1) * pageSize;

        if (offset > int.MaxValue)
        {
            return BadRequest(new
            {
                message = "Requested page is too large."
            });
        }

        if (await _users.GetByIdAsync(
            userId, cancellationToken) is null)
        {
            return Unauthorized();
        }

        List<SearchResultRow> rows;

        if (kind == "persons")
        {
            rows = await _search.SearchPersonsAsync(
                userId, query, (int)offset,
                pageSize, cancellationToken);
        }
        else if (kind == "structured")
        {
            rows = await _search.SearchStructuredAsync(
                userId, title, plot, character, personName,
                (int)offset, pageSize, cancellationToken);
        }
        else if (kind == "exact-match")
{
    var words = query.Split(
        ' ', StringSplitOptions.RemoveEmptyEntries);

    rows = await _search.SearchExactMatchAsync(
        words, (int)offset,
        pageSize, cancellationToken);
}
else if (kind == "best-match")
{
    var words = query.Split(
        ' ', StringSplitOptions.RemoveEmptyEntries);

    rows = await _search.SearchBestMatchAsync(
        words, (int)offset,
        pageSize, cancellationToken);
}
else
{
    rows = await _search.SearchTitlesAsync(
        userId, query, (int)offset,
        pageSize, cancellationToken);
}
if (kind == "exact-match" || kind == "best-match")
{
    var queryText = JsonSerializer.Serialize(new
    {
        search_type = kind,
        query
    });

    await _history.AddAsync(
        userId, queryText, cancellationToken);
}
        var totalCount = rows.FirstOrDefault()?.TotalCount ?? 0;
        var totalPages = (long)Math.Ceiling(
            totalCount / (double)pageSize);

        // An empty page still contains a count-only database row.
        var items = rows
            .Where(row => row.Id is not null)
            .Select(row => ToResponse(kind, row))
            .ToList();

        string? PageUrl(int targetPage)
        {
            if (kind == "structured")
            {
                return Url.Action(
                    nameof(SearchStructured),
                    new
                    {
                        title,
                        plot,
                        character,
                        personName,
                        page = targetPage,
                        pageSize
                    });
            }

            return Url.Action(
    kind switch
    {
        "persons" => nameof(SearchPersons),
        "exact-match" => nameof(SearchExactMatch),
        "best-match" => nameof(SearchBestMatch),
        _ => nameof(SearchTitles)
    },
    new { query, page = targetPage, pageSize });
        }

        return Ok(new
        {
            url = PageUrl(page),
            page,
            pageSize,
            totalCount,
            totalPages,
            previous = page > 1 && page - 1 <= totalPages
                ? PageUrl(page - 1)
                : null,
            next = page < totalPages
                ? PageUrl(page + 1)
                : null,
            items
        });
    }

    private object ToResponse(string kind, SearchResultRow row)
    {
        if (kind == "persons")
        {
            return new
            {
                url = Url.Action(
                    nameof(PersonsController.GetById),
                    "Persons",
                    new { nconst = row.Id }),
                nconst = row.Id,
                primaryName = row.Name
            };
        }

        return new
        {
            url = Url.Action(
                nameof(TitlesController.GetById),
                "Titles",
                new { tconst = row.Id }),
            tconst = row.Id,
            primaryTitle = row.Name,
            plot = row.Plot,
matchCount = row.MatchCount
        };
    }
}