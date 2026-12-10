<script lang="ts">
    import { Article, ArticleHeader, Pager, Parts, SequenceTrack, Toc, plain } from '@mvarble/mesearch-ui';

    let { data } = $props();
</script>

<svelte:head>
    <title>{data.title} · Physics and Electronics</title>
    {#if !data.folder && data.summary}<meta name="description" content={plain(data.summary)} />{/if}
</svelte:head>

{#snippet header()}
    <ArticleHeader crumbs={data.crumbs} titleHtml={data.titleHtml}>
        {#if !data.folder && data.partner}
            <p class="partner">
                {#if data.partnerKind == 'classroom'}
                    After this review hour: <a href={data.partner.url}>its classroom section</a>.
                {:else}
                    The review hour this section follows: <a href={data.partner.url}>{@html data.partner.titleHtml}</a>.
                {/if}
            </p>
        {/if}
    </ArticleHeader>
{/snippet}

{#snippet track()}
    {#if !data.folder && data.track}
        <SequenceTrack
            title={data.track.title}
            url={data.track.url}
            items={data.track.items}
            current={data.track.current}
            eyebrow={data.track.label}
        />
    {/if}
{/snippet}

{#snippet contents(folded: boolean)}
    {#if !data.folder}
        <Toc entries={data.toc} label={folded ? 'Contents' : 'On this page'} />
    {/if}
{/snippet}

{#snippet after()}
    {#if data.folder}
        {#if data.parts.length}
            <Parts parts={data.parts} />
        {:else}
            <p class="empty">{data.empty}</p>
        {/if}
    {:else}
        {#each data.lists as list (list.heading)}
            <section class="list">
                <h2>{list.heading}</h2>
                <Parts parts={list.parts} />
            </section>
        {/each}
    {/if}
{/snippet}

{#snippet footer()}
    {#if !data.folder}
        {#if data.previous || data.next}
            <Pager label="Through the unit" previous={data.previous} next={data.next} />
        {/if}
        <p class="source"><a href={data.source}>This page's source on GitHub</a></p>
    {/if}
{/snippet}

{#if data.folder}
    <Article {header} {after}>
        {#snippet children()}{/snippet}
    </Article>
{:else}
    <Article
        kind={data.kind}
        {header}
        {after}
        {footer}
        left={data.track ? track : undefined}
        leftLabel={data.track?.label}
        right={data.toc.length ? contents : undefined}
    >
        {#snippet children()}
            <div class="course-page kind-{data.kind}">
                <data.Content />
            </div>
        {/snippet}
    </Article>
{/if}
