namespace DermaClinic.Web.Configurations;

/// <summary>Controls database lifecycle on startup (development only).</summary>
public class DatabaseOptions
{
  public bool RecreateOnStartup { get; set; } = false;
}
