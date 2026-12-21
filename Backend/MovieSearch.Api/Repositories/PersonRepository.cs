using Microsoft.EntityFrameworkCore;
using MovieSearch.Api.Data;
using MovieSearch.Api.Models;

namespace MovieSearch.Api.Repositories;

public class PersonRepository : IPersonRepository
{
    private readonly MovieDbContext _context;

    public PersonRepository(MovieDbContext context)
    {
        _context = context;
    }

    public Task<Person?> GetByIdAsync(
        string nconst,
        CancellationToken cancellationToken = default)
    {
        return _context.Persons
            .AsNoTracking()
            .SingleOrDefaultAsync(
                person => person.Nconst == nconst,
                cancellationToken);
    }

    public Task<int> CountAsync(
        CancellationToken cancellationToken = default)
    {
        return _context.Persons.CountAsync(cancellationToken);
    }

    public Task<List<Person>> GetPageAsync(
        int offset,
        int pageSize,
        CancellationToken cancellationToken = default)
    {
        return _context.Persons
            .AsNoTracking()
            .OrderBy(person => person.Nconst)
            .Skip(offset)
            .Take(pageSize)
            .ToListAsync(cancellationToken);
    }

    public Task<int> CountTitlesAsync(
        string nconst,
        CancellationToken cancellationToken = default)
    {
        return _context.Titles
            .Where(title => _context.Credits.Any(
                credit => credit.Tconst == title.Tconst
                    && credit.Nconst == nconst))
            .CountAsync(cancellationToken);
    }

    public Task<List<Title>> GetTitlesPageAsync(
        string nconst,
        int offset,
        int pageSize,
        CancellationToken cancellationToken = default)
    {
        return _context.Titles
            .AsNoTracking()
            .Where(title => _context.Credits.Any(
                credit => credit.Tconst == title.Tconst
                    && credit.Nconst == nconst))
            .OrderBy(title => title.Tconst)
            .Skip(offset)
            .Take(pageSize)
            .ToListAsync(cancellationToken);
    }
    public Task<List<CoPlayerRow>> GetCoPlayersAsync(
    string nconst,
    int offset,
    int pageSize,
    CancellationToken cancellationToken = default)
{
    return _context.Database
        .SqlQuery<CoPlayerRow>($"""
            SELECT
                nconst AS "Nconst",
                primary_name AS "PrimaryName",
                shared_title_count AS "SharedTitleCount"
            FROM movie.find_coplayers({nconst})
            ORDER BY shared_title_count DESC, nconst
            LIMIT {pageSize}
            OFFSET {offset}
            """)
        .ToListAsync(cancellationToken);
}
public Task<int> CountCoPlayersAsync(
    string nconst,
    CancellationToken cancellationToken = default)
{
    return _context.Database
        .SqlQuery<int>($"""
            SELECT COUNT(*)::integer AS "Value"
            FROM movie.find_coplayers({nconst})
            """)
        .SingleAsync(cancellationToken);
}
public Task<PersonRatingRow?> GetPersonRatingAsync(
    string nconst,
    CancellationToken cancellationToken = default)
{
    return _context.Database
        .SqlQuery<PersonRatingRow>($"""
            SELECT
                nconst AS "Nconst",
                weighted_rating AS "WeightedRating",
                total_votes AS "TotalVotes",
                rated_title_count AS "RatedTitleCount"
            FROM movie.person_rating
            WHERE nconst = {nconst}
            """)
        .SingleOrDefaultAsync(cancellationToken);
}
public Task<List<PersonWordRow>> GetPersonWordsAsync(
    string personName,
    int limit,
    CancellationToken cancellationToken = default)
{
    return _context.Database
        .SqlQuery<PersonWordRow>($"""
            SELECT
                word AS "Word",
                frequency AS "Frequency"
            FROM movie.person_words({personName}, {limit})
            ORDER BY frequency DESC, word COLLATE "C"
            """)
        .ToListAsync(cancellationToken);
}
}