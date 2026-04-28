# SIMAJU Plugin Template

This is a boilerplate for creating a custom plugin in **SIMAJU CORE FRAMEWORK**.

## Usage
1. Clone this repository or copy its contents.
2. Modify `plugin.json`, `index.js`, and `routes.js`.
3. Push to your own Git repository.
4. In SIMAJU CLI, run:
   ```bash
   mji plugin:install <your-git-url>
   ```

The Plugin Manager will automatically discover, load hooks, and register routes for your plugin at runtime.
