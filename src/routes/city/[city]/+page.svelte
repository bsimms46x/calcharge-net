<script lang="ts">
  import CityPage from '../[state]/[city]/+page.svelte';
  let { data } = $props();
</script>

<CityPage {data} />
