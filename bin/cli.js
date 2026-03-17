#!/usr/bin/env node

const { program } = require("commander");
const chalk = require("chalk");
const TrainCommand = require("./lib/train");
const DeployCommand = require("./lib/deploy");
const MonitorCommand = require("./lib/monitor");

program
  .name("ai-task")
  .description("A comprehensive CLI tool for automating AI development and deployment tasks")
  .version("1.0.0");

// Train command
program
  .command("train")
  .description("Start a new training pipeline")
  .requiredOption("-m, --model-type <type>", "Type of model (transformer, cnn, rnn, etc)")
  .requiredOption("-d, --dataset <dataset>", "Dataset type (text-classification, image-classification, etc)")
  .option("-o, --output <path>", "Output directory", "./models")
  .option("--epochs <number>", "Number of training epochs", "10")
  .action(async (options) => {
    try {
      const trainCommand = new TrainCommand();
      await trainCommand.execute(options);
    } catch (error) {
      console.error(chalk.red("Error during training:"), error.message);
      process.exit(1);
    }
  });

// Deploy command
program
  .command("deploy")
  .description("Deploy a trained model")
  .requiredOption("-p, --model-path <path>", "Path to the model file")
  .requiredOption("-t, --target <target>", "Deployment target (docker, aws, local)")
  .option("-n, --name <name>", "Deployment name", "deployment")
  .action(async (options) => {
    try {
      const deployCommand = new DeployCommand();
      await deployCommand.execute(options);
    } catch (error) {
      console.error(chalk.red("Error during deployment:"), error.message);
      process.exit(1);
    }
  });

// Monitor command
program
  .command("monitor")
  .description("Monitor model performance")
  .requiredOption("-i, --model-id <id>", "Model ID to monitor")
  .option("-f, --frequency <seconds>", "Monitoring frequency in seconds", "30")
  .action(async (options) => {
    try {
      const monitorCommand = new MonitorCommand();
      await monitorCommand.execute(options);
    } catch (error) {
      console.error(chalk.red("Error during monitoring:"), error.message);
      process.exit(1);
    }
  });

program.parse();
