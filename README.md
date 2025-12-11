# Conventional Comments

<p align="center">
  <img src="icons/icon128.png" alt="Conventional Comments Logo" width="128" height="128">
</p>

> A browser extension that enhances code reviews by implementing the Conventional Comments standard directly in GitHub and GitLab interfaces.

<p align="center">
  <img src="media/demo.gif" alt="Conventional Comments Demo">
</p>

## The Problem

Code reviews are crucial for maintaining code quality, but they often suffer from:
- Ambiguous or unclear feedback
- Misunderstandings about comment severity
- Difficulty in parsing and tracking different types of feedback
- Inconsistent commenting styles across team members

## The Solution

*Conventional Comments* brings the power of [Conventional Comments](https://conventionalcomments.org/) directly into your GitHub and GitLab workflow. It adds a sleek, intuitive toolbar to every comment box, making it easy to:

- Add standardized labels to your comments (praise, suggestion, issue, etc.)
- Include decorators for additional context (non-blocking, blocking, if-minor)
- Maintain consistent formatting across all review comments
- Toggle between plain text and badge-style formatting
- Limit the extension to specific repositories

## Features

- **Intuitive Toolbar**: Seamlessly integrated into GitHub and GitLab interfaces
- **Standard Labels**:
  - `praise`: Highlight something positive
  - `nitpick`: Minor, non-blocking issues
  - `suggestion`: Suggest specific improvements
  - `issue`: Point out blocking problems
  - `question`: Ask for clarification
  - `thought`: Share a reflection or idea
  - `chore`: Request minor, non-code tasks
  - `todo`: Mark something that needs to be done
- **Decorations**:
  - `(non-blocking)`: Optional changes
  - `(blocking)`: Must be addressed
  - `(if-minor)`: Address if the effort is small
- **Toggle Functionality**: Easily remove labels or decorations
- **Badge Style Option**: Switch between text and visual badge formats
- **Repository Filtering**: Enable the extension only on specific repositories
- **Dark Mode Support**: Seamlessly works with both GitHub and GitLab themes

## Installation

### Chrome
1. Visit the Chrome Web Store (link coming soon)
2. Click "Add to Chrome"
3. The extension will automatically activate on GitHub.com and GitLab.com

### Firefox
1. Visit Firefox Add-ons (link coming soon)
2. Click "Add to Firefox"
3. The extension will automatically activate on GitHub.com and GitLab.com

## Usage

1. Navigate to any pull request or merge request on GitHub or GitLab
2. Click on the comment box
3. Use the toolbar that appears above the comment box:
   - Select a label type (e.g., "suggestion", "issue")
   - Optionally add a decoration
   - Write your comment
4. Your comment will be automatically formatted according to the Conventional Comments standard

### Repository Filtering

To limit the extension to specific repositories:
1. Click the extension icon
2. Toggle off "Enable on all repositories"
3. Enter the repository paths you want to enable (one per line)
   - Example: `github.com/owner/repo`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Building from Source

The extension can be built for both Chrome and Firefox using our build system:

1. Clone the repository and install dependencies:
   ```bash
   git clone <repository-url>
   cd conventional-comments
   npm install
   ```

2. Build for your target browser:
   - For Chrome:
     ```bash
     npm run build:chrome
     ```
   - For Firefox:
     ```bash
     npm run build:firefox
     ```
   - For both browsers:
     ```bash
     npm run build
     ```

   > **Note:** Append ` -- prod` to a build command to generate a minified bundle.

3. Load the extension:
   - Chrome: Load the `build/chrome` directory as an unpacked extension
   - Firefox: Load the `build/firefox` directory as a temporary add-on

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by [conventionalcomments.org](https://conventionalcomments.org/)
- Built with love for the open source community
