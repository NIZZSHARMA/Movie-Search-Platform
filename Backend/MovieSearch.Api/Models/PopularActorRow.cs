namespace MovieSearch.Api.Models;

public class PopularActorRow
{
    public string Nconst { get; set; } = string.Empty;

    public string PrimaryName { get; set; } = string.Empty;

    public decimal? WeightedRating { get; set; }

    public decimal? TotalVotes { get; set; }

    public long? RatedTitleCount { get; set; }
}