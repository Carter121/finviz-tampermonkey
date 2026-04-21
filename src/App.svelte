<script lang="ts">
  import './app.css';

  // The preset name is nested inside the custom dropdown component Finviz uses
  const PRESET_SELECTOR = 'button.fv-select > span:nth-child(1) > span:nth-child(2)';

  function updateTitle(): boolean {
    const span = document.querySelector(PRESET_SELECTOR);
    if (span) {
      const presetName = span.textContent?.trim();
      if (presetName) {
        document.title = presetName;
        return true;
      }
    }
    return false;
  }

  // Preset dropdown may not be in the DOM yet, so poll via MutationObserver
  if (!updateTitle()) {
    const observer = new MutationObserver(() => {
      if (updateTitle()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
</script>
