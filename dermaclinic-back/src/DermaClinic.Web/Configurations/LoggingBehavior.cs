using System.Diagnostics;

namespace DermaClinic.Web.Configurations;

public class LoggingBehavior<TRequest, TResponse>(ILogger<LoggingBehavior<TRequest, TResponse>> logger)
  : IPipelineBehavior<TRequest, TResponse>
  where TRequest : notnull, IMessage
{
  public async ValueTask<TResponse> Handle(
    TRequest                              request,
    MessageHandlerDelegate<TRequest, TResponse> next,
    CancellationToken                     cancellationToken)
  {
    if (logger.IsEnabled(LogLevel.Information))
      logger.LogInformation("Handling {RequestName}: {@Request}", typeof(TRequest).Name, request);

    var sw       = Stopwatch.StartNew();
    var response = await next(request, cancellationToken);

    logger.LogInformation(
      "Handled {RequestName} in {Ms} ms", typeof(TRequest).Name, sw.ElapsedMilliseconds);

    return response;
  }
}
