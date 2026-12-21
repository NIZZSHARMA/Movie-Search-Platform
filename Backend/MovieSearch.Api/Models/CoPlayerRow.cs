namespace MovieSearch.Api.Models;

public class CoPlayerRow
{
    public string Nconst { get; set; } = string.Empty;

    public string PrimaryName { get; set; } = string.Empty;

    public long SharedTitleCount { get; set; }
}