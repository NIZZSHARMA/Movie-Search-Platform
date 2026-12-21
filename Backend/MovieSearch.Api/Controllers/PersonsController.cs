using Microsoft.AspNetCore.Mvc;
using MovieSearch.Api.Dtos;
using MovieSearch.Api.Repositories;

namespace MovieSearch.Api.Controllers;

[ApiController]
[Route("api/persons")]
public class PersonsController : ControllerBase
{
    private readonly IPersonRepository _repository;

    public PersonsController(IPersonRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        CancellationToken cancellationToken = default)
    {
        const int defaultPageSize = 10;
        const int maximumPageSize = 100;

        if (page < 1)
        {
            return BadRequest(new
            {
                message = "Page must be at least 1."
            });
        }

        if (pageSize < 1 || pageSize > maximumPageSize)
        {
            pageSize = defaultPageSize;
        }

        var offset = ((long)page - 1) * pageSize;

        if (offset > int.MaxValue)
        {
            return BadRequest(new
            {
                message = "Requested page is too large."
            });
        }

        var totalCount = await _repository.CountAsync(
            cancellationToken);

        var totalPages = (int)Math.Ceiling(
            totalCount / (double)pageSize);

        var persons = await _repository.GetPageAsync(
            (int)offset, pageSize, cancellationToken);

        var items = persons.Select(person => new PersonDto
        {
            Url = Url.Action(
                nameof(GetById),
                new { nconst = person.Nconst }),
            Nconst = person.Nconst,
            PrimaryName = person.PrimaryName,
            BirthYear = person.BirthYear,
            DeathYear = person.DeathYear
        });

        return Ok(new
        {
            url = Url.Action(
                nameof(GetAll),
                new { page, pageSize }),
            page,
            pageSize,
            totalCount,
            totalPages,
            previous = page > 1 && page - 1 <= totalPages
                ? Url.Action(
                    nameof(GetAll),
                    new { page = page - 1, pageSize })
                : null,
            next = page < totalPages
                ? Url.Action(
                    nameof(GetAll),
                    new { page = page + 1, pageSize })
                : null,
            items
        });
    }

    [HttpGet("{nconst}")]
    public async Task<IActionResult> GetById(
        string nconst,
        CancellationToken cancellationToken)
    {
        var person = await _repository.GetByIdAsync(
            nconst, cancellationToken);

        if (person is null)
        {
            return NotFound();
        }

        return Ok(new PersonDto
        {
            Url = Url.Action(
                nameof(GetById),
                new { nconst = person.Nconst }),
            Nconst = person.Nconst,
            PrimaryName = person.PrimaryName,
            BirthYear = person.BirthYear,
            DeathYear = person.DeathYear
        });
    }

    [HttpGet("{nconst}/titles")]
    public async Task<IActionResult> GetTitles(
        string nconst,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        CancellationToken cancellationToken = default)
    {
        const int defaultPageSize = 10;
        const int maximumPageSize = 100;

        if (page < 1)
        {
            return BadRequest(new
            {
                message = "Page must be at least 1."
            });
        }

        if (pageSize < 1 || pageSize > maximumPageSize)
        {
            pageSize = defaultPageSize;
        }

        var offset = ((long)page - 1) * pageSize;

        if (offset > int.MaxValue)
        {
            return BadRequest(new
            {
                message = "Requested page is too large."
            });
        }

        var person = await _repository.GetByIdAsync(
            nconst, cancellationToken);

        if (person is null)
        {
            return NotFound();
        }

        var totalCount = await _repository.CountTitlesAsync(
            nconst, cancellationToken);

        var totalPages = (int)Math.Ceiling(
            totalCount / (double)pageSize);

        var titles = await _repository.GetTitlesPageAsync(
            nconst, (int)offset, pageSize, cancellationToken);

        var items = titles.Select(title => new TitleSummaryDto
        {
            Url = Url.Action(
                nameof(TitlesController.GetById),
                "Titles",
                new { tconst = title.Tconst }),
            Tconst = title.Tconst,
            PrimaryTitle = title.PrimaryTitle,
            TitleType = title.TitleType,
            StartYear = title.StartYear
        });

        return Ok(new
        {
            url = Url.Action(
                nameof(GetTitles),
                new { nconst, page, pageSize }),
            page,
            pageSize,
            totalCount,
            totalPages,
            previous = page > 1 && page - 1 <= totalPages
                ? Url.Action(
                    nameof(GetTitles),
                    new { nconst, page = page - 1, pageSize })
                : null,
            next = page < totalPages
                ? Url.Action(
                    nameof(GetTitles),
                    new { nconst, page = page + 1, pageSize })
                : null,
            items
        });
    }
    [HttpGet("{nconst}/coplayers")]
public async Task<IActionResult> GetCoPlayers(
    string nconst,
    [FromQuery] int page = 1,
    [FromQuery] int pageSize = 10,
    CancellationToken cancellationToken = default)
{
    const int defaultPageSize = 10;
    const int maximumPageSize = 100;

    if (page < 1)
    {
        return BadRequest(new
        {
            message = "Page must be at least 1."
        });
    }

    if (pageSize < 1 || pageSize > maximumPageSize)
    {
        pageSize = defaultPageSize;
    }

    var offset = ((long)page - 1) * pageSize;

    if (offset > int.MaxValue)
    {
        return BadRequest(new
        {
            message = "Requested page is too large."
        });
    }

    var person = await _repository.GetByIdAsync(
        nconst, cancellationToken);

    if (person is null)
    {
        return NotFound();
    }

    var totalCount = await _repository.CountCoPlayersAsync(
        nconst, cancellationToken);

    var totalPages = (int)Math.Ceiling(
        totalCount / (double)pageSize);

    var coPlayers = await _repository.GetCoPlayersAsync(
        nconst, (int)offset, pageSize, cancellationToken);

    var items = coPlayers.Select(coPlayer => new
    {
        url = Url.Action(
            nameof(GetById),
            new { nconst = coPlayer.Nconst }),
        nconst = coPlayer.Nconst,
        primaryName = coPlayer.PrimaryName,
        sharedTitleCount = coPlayer.SharedTitleCount
    });

    return Ok(new
    {
        url = Url.Action(
            nameof(GetCoPlayers),
            new { nconst, page, pageSize }),
        page,
        pageSize,
        totalCount,
        totalPages,
        previous = page > 1 && page - 1 <= totalPages
            ? Url.Action(
                nameof(GetCoPlayers),
                new { nconst, page = page - 1, pageSize })
            : null,
        next = page < totalPages
            ? Url.Action(
                nameof(GetCoPlayers),
                new { nconst, page = page + 1, pageSize })
            : null,
        items
    });
}
[HttpGet("{nconst}/rating")]
public async Task<IActionResult> GetPersonRating(
    string nconst,
    CancellationToken cancellationToken)
{
    var person = await _repository.GetByIdAsync(
        nconst, cancellationToken);

    if (person is null)
    {
        return NotFound();
    }

    var rating = await _repository.GetPersonRatingAsync(
        nconst, cancellationToken);

    if (rating is null)
    {
        return NotFound();
    }

    return Ok(rating);
}
[HttpGet("{nconst}/words")]
public async Task<IActionResult> GetPersonWords(
    string nconst,
    [FromQuery] int limit = 10,
    CancellationToken cancellationToken = default)
{
    if (limit < 1 || limit > 100)
    {
        return BadRequest(new
        {
            message = "Limit must be between 1 and 100."
        });
    }

    var person = await _repository.GetByIdAsync(
        nconst, cancellationToken);

    if (person is null || string.IsNullOrWhiteSpace(person.PrimaryName))
{
    return NotFound();
}

    var words = await _repository.GetPersonWordsAsync(
        person.PrimaryName, limit, cancellationToken);

    return Ok(words);
}
}