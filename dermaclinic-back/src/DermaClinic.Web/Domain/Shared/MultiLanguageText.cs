using System.Text.RegularExpressions;

namespace DermaClinic.Web.Domain.Shared;

/// <summary>
/// Immutable value object that stores a single piece of content in multiple
/// languages (es / en / pt).  Stored in the database as a JSON column.
/// </summary>
public sealed record MultiLanguageText
{
  private readonly IReadOnlyDictionary<string, string> _values;

  public IReadOnlyDictionary<string, string> Values => _values;

  // Parameterless ctor required by EF Core value conversion
  public MultiLanguageText()
  {
    _values = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
  }

  private MultiLanguageText(IReadOnlyDictionary<string, string> values)
  {
    _values = new Dictionary<string, string>(values, StringComparer.OrdinalIgnoreCase);
  }

  public static MultiLanguageText Empty => new();

  /// <summary>Creates an instance from a plain dictionary keyed by language code.</summary>
  public static MultiLanguageText From(IReadOnlyDictionary<string, string> values)
    => new(values);

  /// <summary>Creates an instance from the three supported language codes.</summary>
  public static MultiLanguageText From(string es, string en, string pt)
    => new(new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
    {
      ["es"] = es,
      ["en"] = en,
      ["pt"] = pt
    });

  /// <summary>Returns the value for a given language code, falling back to Spanish then any available value.</summary>
  public string Get(string languageCode, string fallback = "es")
  {
    if (_values.TryGetValue(languageCode, out var v)) return v;
    if (_values.TryGetValue(fallback,      out var f)) return f;
    return _values.Values.FirstOrDefault() ?? string.Empty;
  }

  /// <summary>Non-destructive update â€“ returns a new instance with the given language set.</summary>
  public MultiLanguageText With(string languageCode, string value)
  {
    var copy = new Dictionary<string, string>(_values, StringComparer.OrdinalIgnoreCase)
    {
      [languageCode] = value
    };
    return new MultiLanguageText(copy);
  }
}
