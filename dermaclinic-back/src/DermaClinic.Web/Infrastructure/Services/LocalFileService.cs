using System.Text;

namespace DermaClinic.Web.Infrastructure.Services;

/// <summary>
/// LOCAL / TESTING implementation of <see cref="IFileService"/>.
/// Stores files under  {ContentRootPath}/uploads/  and returns a relative URL.
/// Replace with a cloud implementation (S3, Azure Blob, etc.) for production.
/// </summary>
public sealed class LocalFileService(IWebHostEnvironment env, ILogger<LocalFileService> logger) : IFileService
{
    private const string LocalFileServer = "http://localhost:8000";
    private const string UploadFolder = "uploads";

    public async Task<string> SaveBase64FileAsync(
        string base64Data, string fileName, string contentType, CancellationToken ct = default)
    {
        var uploadsDir = Path.Combine(env.ContentRootPath, UploadFolder);
        Directory.CreateDirectory(uploadsDir);

        // Generate a unique name to avoid collisions
        var ext = Path.GetExtension(fileName).ToLowerInvariant();
        if (string.IsNullOrEmpty(ext)) ext = MimeToExtension(contentType);
        var safe = $"{Guid.NewGuid():N}{ext}";
        var dest = Path.Combine(uploadsDir, safe);

        var bytes = Convert.FromBase64String(base64Data);
        await File.WriteAllBytesAsync(dest, bytes, ct);

        logger.LogInformation("LocalFileService: saved {Bytes} bytes -> {Path}", bytes.Length, dest);
        return $"{LocalFileServer}/{UploadFolder}/{safe}";   // relative URL served as static file
    }

    public string GetFileUrl(string storedKey) => storedKey;

    private static string MimeToExtension(string mime) => mime switch
    {
        "image/jpeg" => ".jpg",
        "image/png" => ".png",
        "image/gif" => ".gif",
        "image/webp" => ".webp",
        "application/pdf" => ".pdf",
        _ => ".bin"
    };
}