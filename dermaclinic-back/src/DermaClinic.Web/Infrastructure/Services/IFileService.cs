namespace DermaClinic.Web.Infrastructure.Services;

/// <summary>Saves and retrieves files on behalf of the application.</summary>
public interface IFileService
{
    /// <summary>
    /// Persists a base64-encoded file and returns its stored URL/path.
    /// </summary>
    /// <param name="base64Data">Pure base64 string (no data-URL prefix).</param>
    /// <param name="fileName">Suggested file name including extension.</param>
    /// <param name="contentType">MIME type, e.g. "image/jpeg".</param>
    /// <param name="ct">Cancellation token</param>
    Task<string> SaveBase64FileAsync(string base64Data, string fileName, string contentType, CancellationToken ct = default);

    /// <summary>Returns the absolute URL or relative path for a stored file key.</summary>
    string GetFileUrl(string storedKey);
}