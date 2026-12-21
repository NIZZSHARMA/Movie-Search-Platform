namespace MovieSearch.Api.Models;

public class PersonRatingRow
{
    public string Nconst { get; set; } = string.Empty;

    public decimal WeightedRating { get; set; }

    public decimal TotalVotes { get; set; }

    public long RatedTitleCount { get; set; }
}