using Microsoft.EntityFrameworkCore;
using MovieSearch.Api.Data;
using MovieSearch.Api.Dtos;
using MovieSearch.Api.Models;

namespace MovieSearch.Api.Repositories;

public class TitleRepository : ITitleRepository
{
    private readonly MovieDbContext _context;

    public TitleRepository(MovieDbContext context)
    {
        _context = context;
    }

    public Task<Title?> GetByIdAsync(
        string tconst,
        CancellationToken cancellationToken = default)
    {
        return _context.Titles
            .AsNoTracking()
            .SingleOrDefaultAsync(
                title => title.Tconst == tconst,
                cancellationToken);
    }

    public Task<int> CountAsync(
        CancellationToken cancellationToken = default)
    {
        return _context.Titles.CountAsync(cancellationToken);
    }

    public Task<List<Title>> GetPageAsync(
        int offset,
        int pageSize,
        CancellationToken cancellationToken = default)
    {
        return _context.Titles
            .AsNoTracking()
            .OrderBy(title => title.Tconst)
            .Skip(offset)
            .Take(pageSize)
            .ToListAsync(cancellationToken);
    }

    public Task<OmdbExtra?> GetOmdbExtraAsync(
        string tconst,
        CancellationToken cancellationToken = default)
    {
        return _context.OmdbExtras
            .AsNoTracking()
            .SingleOrDefaultAsync(
                extra => extra.Tconst == tconst,
                cancellationToken);
    }

    public Task<List<string>> GetGenresAsync(
        string tconst,
        CancellationToken cancellationToken = default)
    {
        return _context.TitleGenres
            .AsNoTracking()
            .Where(item => item.Tconst == tconst)
            .OrderBy(item => item.Genre)
            .Select(item => item.Genre)
            .ToListAsync(cancellationToken);
    }

    public Task<int> CountCreditsAsync(
        string tconst,
        CancellationToken cancellationToken = default)
    {
        return _context.Credits
            .CountAsync(
                credit => credit.Tconst == tconst,
                cancellationToken);
    }

    public Task<List<CreditDto>> GetCreditsPageAsync(
        string tconst,
        int offset,
        int pageSize,
        CancellationToken cancellationToken = default)
    {
        return (
            from credit in _context.Credits.AsNoTracking()
            join person in _context.Persons.AsNoTracking()
                on credit.Nconst equals person.Nconst
            where credit.Tconst == tconst
            orderby credit.Ordering
            select new CreditDto
            {
                Tconst = credit.Tconst,
                Ordering = credit.Ordering,
                Nconst = credit.Nconst,
                PrimaryName = person.PrimaryName,
                Category = credit.Category,
                Job = credit.Job,
                Characters = credit.Characters
            })
            .Skip(offset)
            .Take(pageSize)
            .ToListAsync(cancellationToken);
    }

    public Task<CreditDto?> GetCreditByIdAsync(
        string tconst,
        int ordering,
        CancellationToken cancellationToken = default)
    {
        return (
            from credit in _context.Credits.AsNoTracking()
            join person in _context.Persons.AsNoTracking()
                on credit.Nconst equals person.Nconst
            where credit.Tconst == tconst
                && credit.Ordering == ordering
            select new CreditDto
            {
                Tconst = credit.Tconst,
                Ordering = credit.Ordering,
                Nconst = credit.Nconst,
                PrimaryName = person.PrimaryName,
                Category = credit.Category,
                Job = credit.Job,
                Characters = credit.Characters
            })
            .SingleOrDefaultAsync(cancellationToken);
    }
        public Task<TitleRating?> GetRatingAsync(
        string tconst,
        CancellationToken cancellationToken = default)
    {
        return _context.TitleRatings
            .SingleOrDefaultAsync(
                rating => rating.Tconst == tconst,
                cancellationToken);
    }
    public Task<List<PopularActorRow>> GetPopularActorsAsync(
    string tconst,
    CancellationToken cancellationToken = default)
{
    return _context.Database
        .SqlQuery<PopularActorRow>($"""
            SELECT
                nconst AS "Nconst",
                primary_name AS "PrimaryName",
                weighted_rating AS "WeightedRating",
                total_votes AS "TotalVotes",
                rated_title_count AS "RatedTitleCount"
            FROM movie.popular_actors({tconst})
            ORDER BY
                weighted_rating DESC NULLS LAST,
                total_votes DESC NULLS LAST,
                nconst
            """)
        .ToListAsync(cancellationToken);
}

public Task<List<SimilarTitleRow>> GetSimilarTitlesAsync(
    string tconst,
    int limit,
    CancellationToken cancellationToken = default)
{
    return _context.Database
        .SqlQuery<SimilarTitleRow>($"""
            SELECT
                tconst AS "Tconst",
                primary_title AS "PrimaryTitle",
                shared_genre_count AS "SharedGenreCount",
                similarity_score AS "SimilarityScore"
            FROM movie.similar_by_genre({tconst}, {limit})
            ORDER BY
                similarity_score DESC,
                shared_genre_count DESC,
                tconst
            """)
        .ToListAsync(cancellationToken);
}
}