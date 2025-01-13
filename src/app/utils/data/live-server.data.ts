import { IProject } from "../IProject";

export const liveServerData: IProject = {
  id: "D861BC2A-E9F7-4CF1-8F9B-886C255E723C",
  name: "Flutter Architecture Generator 💓",
  description:
    "A Visual Studio Code extension to scaffold Flutter projects with clean architecture patterns like MVVM, MVC, and NextWay's architecture.",
  projectLink:
    "https://github.com/jamalihassan0307/flutter-architecture-generator",
  isFeatured: true,
  liveUrl: "https://shorturl.at/xa6mc",
  features: [
    "Generate clean architecture templates for Flutter projects.",
    "Supports modular and scalable project structure (MVVM, MVC, NextWay's).",
    "Automatically updates pubspec.yaml with essential dependencies.",
    "Pre-defined boilerplate code templates for faster setup.",
  ],
  tags: ["node.js"],
  techStuff: ["Node.js", "vscode-extension"],
  additionalData: [
    {
      title: "About",
      data: [
        "The extension provides a clean project structure to improve scalability and maintainability.",
        "Supports over 74 installs with positive feedback from users.",
        "Includes pre-configured boilerplate templates for files like main.dart, constants, routers, and themes.",
      ],
    },
    {
      title: "Installation",
      data: [
        "Install directly from the Visual Studio Code Marketplace.",
        "Alternatively, clone the repository and install manually using the following commands:",
        "1. git clone https://github.com/jamalihassan0307/flutter-architecture-generator.git",
        "2. cd flutter-architecture-generator",
        "3. vsce package",
        "4. code --install-extension flutter-architecture-generator-0.0.1.vsix",
      ],
    },
  ],
};
