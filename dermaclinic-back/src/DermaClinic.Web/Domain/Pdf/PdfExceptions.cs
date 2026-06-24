namespace DermaClinic.Web.Domain.Pdf;

public sealed class PdfStyleException(string message, Exception? inner = null)
    : Exception(message, inner);

public sealed class PdfExportException(string message, Exception? inner = null)
    : Exception(message, inner);