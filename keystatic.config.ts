import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: {
    kind: 'github',
    repo: 'Tamani669/srovnaniautoskol',
  },
  singletons: {
    homepage: singleton({
      label: 'Homepage',
      path: 'src/content/homepage',
      schema: {
        heroTitle: fields.text({
          label: 'Hlavní nadpis',
          defaultValue: 'Srovnání autoškol v Praze 1–22',
        }),
        heroSubtitle: fields.text({
          label: 'Podnadpis',
          multiline: true,
        }),
        showStats: fields.checkbox({
          label: 'Zobrazit přehled cen a počtu škol',
          defaultValue: true,
        }),
        featuredArticlesCount: fields.integer({
          label: 'Počet článků dole na homepage',
          defaultValue: 3,
          validation: { min: 1, max: 6 },
        }),
        forumUrl: fields.url({
          label: 'Odkaz na samostatné fórum',
        }),
        applicationIntro: fields.text({
          label: 'Úvodní text u Online přihlášky',
          multiline: true,
        }),
        applicationConsentText: fields.text({
          label: 'Text souhlasu se zpracováním údajů',
          multiline: true,
        }),
      },
    }),
    navigation: singleton({
      label: 'Menu a hlavička',
      path: 'src/content/navigation',
      schema: {
        siteTitle: fields.text({
          label: 'Název webu (nad menu)',
          defaultValue: 'Srovnání autoškol',
        }),
        logo: fields.image({
          label: 'Logo / obrázek v hlavičce',
          directory: 'src/assets/images/header',
          publicPath: '../../assets/images/header/',
        }),
        items: fields.array(
          fields.object({
            label: fields.text({ label: 'Název položky' }),
            href: fields.text({ label: 'Odkaz (např. /katalog, /prihlaska)' }),
          }),
          {
            label: 'Položky menu',
            itemLabel: (props) => props.fields.label.value || 'Položka',
          }
        ),
      },
    }),
  },
  collections: {
    autoskoly: collection({
      label: 'Autoškoly (katalog)',
      slugField: 'nazev',
      path: 'src/content/autoskoly/*',
      schema: {
        nazev: fields.slug({ name: { label: 'Název autoškoly' } }),
        mestskaCast: fields.text({ label: 'Městská část (Praha 1–22)' }),
        adresa: fields.text({ label: 'Adresa' }),
        email: fields.text({ label: 'E-mail' }),
        telefon: fields.text({ label: 'Telefon' }),
        web: fields.text({ label: 'Web' }),
        cenaB: fields.integer({ label: 'Cena sk. B (Kč)' }),
        splatky: fields.text({ label: 'Splátky' }),
        aktivniPrihlasky: fields.checkbox({
          label: 'Aktivní přihlášky',
          defaultValue: true,
        }),
        popis: fields.text({
          label: 'Krátký popis (nepovinné)',
          multiline: true,
        }),
      },
    }),
    praktickeTipy: collection({
      label: 'Praktické tipy',
      slugField: 'title',
      path: 'src/content/prakticke-tipy/*',
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Název článku' } }),
        publishedAt: fields.date({ label: 'Datum publikace' }),
        coverImage: fields.image({
          label: 'Náhledový obrázek',
          directory: 'src/assets/images/tipy',
          publicPath: '../../assets/images/tipy/',
        }),
        excerpt: fields.text({
          label: 'Krátký úryvek (na karty)',
          multiline: true,
        }),
        content: fields.markdoc({ label: 'Obsah článku' }),
      },
    }),
    zapiskyZAutoskoly: collection({
      label: 'Zápisky z autoškoly',
      slugField: 'title',
      path: 'src/content/zapisky-z-autoskoly/*',
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Název zápisku' } }),
        publishedAt: fields.date({ label: 'Datum publikace' }),
        coverImage: fields.image({
          label: 'Náhledový obrázek',
          directory: 'src/assets/images/zapisky',
          publicPath: '../../assets/images/zapisky/',
        }),
        excerpt: fields.text({
          label: 'Krátký úryvek (na karty)',
          multiline: true,
        }),
        content: fields.markdoc({ label: 'Obsah zápisku' }),
      },
    }),
  },
});
