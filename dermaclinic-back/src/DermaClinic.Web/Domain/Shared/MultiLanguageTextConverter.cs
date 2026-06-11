using System.Text.Json;
using DermaClinic.Web.Domain.Shared;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DermaClinic.Web.Domain.Shared;

/// <summary>EF Core value converter: MultiLanguageText â†” JSON string column.</summary>
public sealed class MultiLanguageTextConverter : ValueConverter<MultiLanguageText, string>
{
  public MultiLanguageTextConverter()
    : base(
      mlt => JsonSerializer.Serialize(mlt.Values, (JsonSerializerOptions?)null),
      json => MultiLanguageText.From(
        JsonSerializer.Deserialize<Dictionary<string, string>>(json, (JsonSerializerOptions?)null)
          ?? new Dictionary<string, string>()))
  {
  }
}
