var builder = DistributedApplication.CreateBuilder(args);

// SQL Server container
var sqlServer = builder.AddSqlServer("sqlserver")
  .WithLifetime(ContainerLifetime.Persistent);

var appDb = sqlServer.AddDatabase("AppDb_Postgres");

// Register the API project and link the DB
builder.AddProject<Projects.DermaClinic_Web>("web")
       .WithEnvironment("ASPNETCORE_ENVIRONMENT", builder.Environment.EnvironmentName)
       .WithReference(appDb)
       .WaitFor(appDb)
       .WithUrl("https://localhost:57379");

builder.Build().Run();
