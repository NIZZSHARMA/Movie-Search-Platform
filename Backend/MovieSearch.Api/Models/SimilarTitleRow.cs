namespace MovieSearch.Api.Models;

public class SimilarTitleRow
{
    public string Tconst { get; set; } = string.Empty;

    public string PrimaryTitle { get; set; } = string.Empty;

    public long SharedGenreCount { get; set; }

    public decimal SimilarityScore { get; set; }
}