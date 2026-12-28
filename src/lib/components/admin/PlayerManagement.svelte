<script lang="ts">
  import { onMount } from 'svelte';
  import { Loader2, Pencil, Plus, Trash2 } from 'lucide-svelte';
  import Modal from '../ui/Modal.svelte';
  import Switch from '../ui/Switch.svelte';
  import { supabase } from '#lib/supabase.js';
  import { toast } from '#lib/toast.svelte.js';
  import type { PlayerRow } from '#lib/types.js';

  type PlayerForm = {
    player_id: string;
    display_name: string;
    username: string;
    role: string;
    team: string;
    tier: string;
    kills: number;
    deaths: number;
    wins: number;
    losses: number;
    pvp_score: number;
    event_score: number;
    lore_points: number;
    is_creator: boolean;
    is_online: boolean;
    profile_image: string;
    youtube_url: string;
    twitch_url: string;
    twitter_url: string;
    instagram_url: string;
    bio: string;
  };

  const emptyForm: PlayerForm = {
    player_id: '',
    display_name: '',
    username: '',
    role: 'Player',
    team: '',
    tier: 'Bronze',
    kills: 0,
    deaths: 0,
    wins: 0,
    losses: 0,
    pvp_score: 0,
    event_score: 0,
    lore_points: 0,
    is_creator: false,
    is_online: false,
    profile_image: '',
    youtube_url: '',
    twitch_url: '',
    twitter_url: '',
    instagram_url: '',
    bio: ''
  };

  let players = $state<PlayerRow[]>([]);
  let loading = $state(true);
  let dialogOpen = $state(false);
  let editing = $state<PlayerRow | null>(null);
  let saving = $state(false);
  let form = $state<PlayerForm>({ ...emptyForm });

  async function load() {
    loading = true;
    const { data, error } = await supabase.from('players').select('*').order('display_name', { ascending: true });
    if (error) toast.error('Could not load players', error.message);
    players = data ?? [];
    loading = false;
  }

  onMount(load);

  function openNew() {
    editing = null;
    form = { ...emptyForm };
    dialogOpen = true;
  }

  function openEdit(player: PlayerRow) {
    editing = player;
    form = {
      player_id: player.player_id,
      display_name: player.display_name,
      username: player.username,
      role: player.role || 'Player',
      team: player.team || '',
      tier: player.tier || 'Bronze',
      kills: player.kills ?? 0,
      deaths: player.deaths ?? 0,
      wins: player.wins ?? 0,
      losses: player.losses ?? 0,
      pvp_score: player.pvp_score ?? 0,
      event_score: player.event_score ?? 0,
      lore_points: player.lore_points ?? 0,
      is_creator: player.is_creator ?? false,
      is_online: player.is_online ?? false,
      profile_image: player.profile_image || '',
      youtube_url: player.youtube_url || '',
      twitch_url: player.twitch_url || '',
      twitter_url: player.twitter_url || '',
      instagram_url: player.instagram_url || '',
      bio: player.bio || ''
    };
    dialogOpen = true;
  }

  async function save() {
    if (!form.player_id.trim() || !form.display_name.trim() || !form.username.trim()) {
      toast.error('Player ID, display name and username are required');
      return;
    }
    saving = true;
    const payload = {
      player_id: form.player_id.trim(),
      display_name: form.display_name.trim(),
      username: form.username.trim(),
      role: form.role || null,
      team: form.team || null,
      tier: form.tier || null,
      kills: form.kills,
      deaths: form.deaths,
      wins: form.wins,
      losses: form.losses,
      pvp_score: form.pvp_score,
      event_score: form.event_score,
      lore_points: form.lore_points,
      is_creator: form.is_creator,
      is_online: form.is_online,
      profile_image: form.profile_image || null,
      youtube_url: form.youtube_url || null,
      twitch_url: form.twitch_url || null,
      twitter_url: form.twitter_url || null,
      instagram_url: form.instagram_url || null,
      bio: form.bio || null
    };
    const { error } = editing
      ? await supabase.from('players').update(payload).eq('id', editing.id)
      : await supabase.from('players').insert(payload);
    saving = false;
    if (error) {
      toast.error('Could not save player', error.message);
      return;
    }
    toast.success('Player saved');
    dialogOpen = false;
    editing = null;
    form = { ...emptyForm };
    await load();
  }

  async function remove(player: PlayerRow) {
    if (!window.confirm(`Delete ${player.display_name}?`)) return;
    const { error } = await supabase.from('players').delete().eq('id', player.id);
    if (error) {
      toast.error('Could not delete player', error.message);
      return;
    }
    toast.success('Player deleted');
    await load();
  }
</script>

<div>
  <div class="mb-4 flex flex-wrap items-center justify-between gap-4">
    <h2 class="font-mojangles text-lg text-foreground">Players ({players.length})</h2>
    <button
      type="button"
      onclick={openNew}
      class="inline-flex items-center gap-2 rounded-xl bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-all hover:brightness-110"
    >
      <Plus class="h-4 w-4" /> Add Player
    </button>
  </div>

  {#if loading}
    <div class="flex justify-center py-12"><Loader2 class="h-6 w-6 animate-spin text-muted" /></div>
  {:else}
    <div class="card-surface overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-border/70 text-left text-[11px] uppercase tracking-wider text-muted">
            <th class="px-4 py-3 font-medium">Player</th>
            <th class="px-4 py-3 font-medium">Role</th>
            <th class="px-4 py-3 font-medium">Team</th>
            <th class="px-4 py-3 font-medium">Tier</th>
            <th class="px-4 py-3 font-medium">K/D</th>
            <th class="px-4 py-3 font-medium">Creator</th>
            <th class="w-24 px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {#each players as player (player.id)}
            <tr class="border-b border-border/40 last:border-0">
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  {#if player.profile_image}
                    <img src={player.profile_image} alt="" class="h-7 w-7 rounded-full object-cover" />
                  {/if}
                  <div>
                    <div class="font-medium text-foreground">{player.display_name}</div>
                    <div class="text-xs text-muted">{player.username}</div>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 text-muted">{player.role}</td>
              <td class="px-4 py-3 text-muted">{player.team || '—'}</td>
              <td class="px-4 py-3">
                <span class="rounded-full bg-tier-diamond/15 px-2 py-0.5 text-xs font-bold text-tier-diamond">{player.tier}</span>
              </td>
              <td class="px-4 py-3 text-muted">{player.kills ?? 0}/{player.deaths ?? 0}</td>
              <td class="px-4 py-3 text-muted">{player.is_creator ? 'Yes' : '—'}</td>
              <td class="px-4 py-3">
                <div class="flex gap-1">
                  <button
                    type="button"
                    onclick={() => openEdit(player)}
                    class="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
                    aria-label={`Edit ${player.display_name}`}
                  >
                    <Pencil class="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onclick={() => remove(player)}
                    class="rounded-lg p-1.5 text-muted hover:bg-destructive/15 hover:text-destructive"
                    aria-label={`Delete ${player.display_name}`}
                  >
                    <Trash2 class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          {/each}
          {#if players.length === 0}
            <tr><td colspan="7" class="px-4 py-10 text-center text-muted">No players yet</td></tr>
          {/if}
        </tbody>
      </table>
    </div>
  {/if}
</div>

<Modal bind:open={dialogOpen} title={editing ? 'Edit player' : 'New player'} size="lg">
  <div class="space-y-4">
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label for="pl-player-id" class="mb-1.5 block text-xs font-medium text-muted">Player ID</label>
        <input id="pl-player-id" class="field" placeholder="USP001" bind:value={form.player_id} />
      </div>
      <div>
        <label for="pl-username" class="mb-1.5 block text-xs font-medium text-muted">Username</label>
        <input id="pl-username" class="field" bind:value={form.username} />
      </div>
    </div>
    <div>
      <label for="pl-display-name" class="mb-1.5 block text-xs font-medium text-muted">Display name</label>
      <input id="pl-display-name" class="field" bind:value={form.display_name} />
    </div>
    <div class="grid gap-4 sm:grid-cols-3">
      <div>
        <label for="pl-role" class="mb-1.5 block text-xs font-medium text-muted">Role</label>
        <input id="pl-role" class="field" bind:value={form.role} />
      </div>
      <div>
        <label for="pl-team" class="mb-1.5 block text-xs font-medium text-muted">Team</label>
        <input id="pl-team" class="field" bind:value={form.team} />
      </div>
      <div>
        <label for="pl-tier" class="mb-1.5 block text-xs font-medium text-muted">Tier</label>
        <select id="pl-tier" class="field" bind:value={form.tier}>
          <option value="Bronze">Bronze</option>
          <option value="Silver">Silver</option>
          <option value="Gold">Gold</option>
          <option value="Diamond">Diamond</option>
        </select>
      </div>
    </div>
    <div class="grid gap-4 sm:grid-cols-3">
      {#each [['Kills', 'kills'], ['Deaths', 'deaths'], ['PvP score', 'pvp_score'], ['Wins', 'wins'], ['Losses', 'losses'], ['Event score', 'event_score'], ['Lore points', 'lore_points']] as const as [label, key], index (key)}
        <div class={index === 6 ? 'sm:col-span-1' : ''}>
          <label for={`pl-${key}`} class="mb-1.5 block text-xs font-medium text-muted">{label}</label>
          <input
            id={`pl-${key}`}
            type="number"
            class="field"
            value={form[key]}
            oninput={(event) => (form[key] = Number.parseInt(event.currentTarget.value, 10) || 0)}
          />
        </div>
      {/each}
    </div>
    <div>
      <label for="pl-bio" class="mb-1.5 block text-xs font-medium text-muted">Bio</label>
      <textarea id="pl-bio" class="field min-h-24" bind:value={form.bio}></textarea>
    </div>
    <div>
      <label for="pl-image" class="mb-1.5 block text-xs font-medium text-muted">Profile image URL</label>
      <input id="pl-image" class="field" bind:value={form.profile_image} />
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label for="pl-youtube" class="mb-1.5 block text-xs font-medium text-muted">YouTube URL</label>
        <input id="pl-youtube" class="field" bind:value={form.youtube_url} />
      </div>
      <div>
        <label for="pl-twitch" class="mb-1.5 block text-xs font-medium text-muted">Twitch URL</label>
        <input id="pl-twitch" class="field" bind:value={form.twitch_url} />
      </div>
      <div>
        <label for="pl-twitter" class="mb-1.5 block text-xs font-medium text-muted">Twitter URL</label>
        <input id="pl-twitter" class="field" bind:value={form.twitter_url} />
      </div>
      <div>
        <label for="pl-instagram" class="mb-1.5 block text-xs font-medium text-muted">Instagram URL</label>
        <input id="pl-instagram" class="field" bind:value={form.instagram_url} />
      </div>
    </div>
    <div class="flex items-center gap-6">
      <div class="flex items-center gap-2">
        <Switch bind:checked={form.is_creator} ariaLabel="Creator" />
        <span class="text-xs text-muted">Creator</span>
      </div>
      <div class="flex items-center gap-2">
        <Switch bind:checked={form.is_online} ariaLabel="Online" />
        <span class="text-xs text-muted">Online</span>
      </div>
    </div>
    <button
      type="button"
      onclick={save}
      disabled={saving}
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-60"
    >
      {#if saving}<Loader2 class="h-4 w-4 animate-spin" />{/if}
      Save Player
    </button>
  </div>
</Modal>
