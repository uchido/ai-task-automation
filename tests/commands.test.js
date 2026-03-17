const TrainCommand = require("../lib/train");
const DeployCommand = require("../lib/deploy");
const MonitorCommand = require("../lib/monitor");

describe("AI Task Automation Commands", () => {
  let trainCommand, deployCommand, monitorCommand;

  beforeEach(() => {
    trainCommand = new TrainCommand();
    deployCommand = new DeployCommand();
    monitorCommand = new MonitorCommand();
  });

  test("Train command should validate model types", async () => {
    const options = {
      modelType: "transformer",
      dataset: "text-classification",
      output: "./test-output",
      epochs: "5"
    };
    
    await expect(trainCommand.execute(options)).resolves.not.toThrow();
  });

  test("Deploy command should validate targets", async () => {
    const options = {
      modelPath: "./test-model.pkl",
      target: "docker",
      name: "test-deployment"
    };
    
    await expect(deployCommand.execute(options)).resolves.not.toThrow();
  });

  test("Monitor command should start monitoring session", async () => {
    const options = {
      modelId: "12345",
      frequency: "1"
    };
    
    // Mock the setInterval to avoid infinite loop
    jest.spyOn(global, "setInterval");
    await monitorCommand.execute(options);
    expect(setInterval).toHaveBeenCalled();
    jest.restoreAllMocks();
  });
});
