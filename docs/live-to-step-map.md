# Живий сайт → новий крок типографіки

Джерело: `style.min.css` живого сайту (126 селекторів із font-size). Розмір «моб.» = при 375px, «десктоп» = при 1440px, у px. Найближчий крок підібраний за сумою відхилень на мобільному і десктопі. Δ = розмір кроку мінус живий розмір; «✓» означає збіг на обох ширинах. Селектори `.errors__title` (404-цифри) і утиліти — позначені окремо.

Це автоматична пропозиція за розміром, а не рішення дизайнера: роль (heading/text/ui) перевіряйте окремо.

## `--step-h1` — 14 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.errors__title` | — | 800 | 120 → 160 | 32 → 72 | -88 / -88 |
| `.errors__main-title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.errors__title.small` | — | — | 40 → 72 | 32 → 72 | -8 / +0 |
| `.expert__header` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.footer__main-title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.info__title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.infrastructures-hero__title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.main-title--h1` | — | — | 32 → 72 | 32 → 72 | ✓ |
| `.pageStories__title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.paper__main-title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.papers-hero__title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.search-hero__title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.story__main-title` | Noto Serif | 400 | 32 → 72 | 32 → 72 | ✓ |
| `.infrastructure__header` | Noto Serif | 400 | 32 → 64 | 32 → 72 | +0 / +8 |

## `--step-3xl` — 1 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.font-small` | — | — | 48 → 48 | 36 → 48 | -12 / +0 |

## `--step-h2` — 14 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.expert-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.expertTitle--h2` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.header__center` | Noto Serif | 400 | 22 → 36 | 20 → 36 | -2 / +0 |
| `.heading--h2` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.infrastructures-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.list-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.main-title--h2` | — | — | 20 → 36 | 20 → 36 | ✓ |
| `.nothing__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.paper-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.person-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.project-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.quote__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.stories__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |
| `.story-card__title` | Noto Serif | 400 | 20 → 36 | 20 → 36 | ✓ |

## `--step-2xl` — 2 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.font-mini` | — | — | 36 → 36 | 28 → 36 | -8 / +0 |
| `.help-form__title` | Noto Serif | 400 | 32 → 36 | 28 → 36 | -4 / +0 |

## `--step-lg` — 5 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.header__lang-btn` | — | 400 | 18 → 22 | 20 → 22 | +2 / +0 |
| `.header__link` | — | 400 | 22 → 22 | 20 → 22 | -2 / +0 |
| `.header__nav-link` | — | 400 | 22 → 22 | 20 → 22 | -2 / +0 |
| `.pagination__next` | — | 400 | 22 → 22 | 20 → 22 | -2 / +0 |
| `.pagination__prev` | — | 400 | 22 → 22 | 20 → 22 | -2 / +0 |

## `--step-read` — 1 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.heading--h4` | IBM Plex Mono | 400 | 18 → 20 | 18 → 20 | ✓ |

## `--step-md` — 30 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.aside__item-link` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.btn` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.data` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.errors__text` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.expertTitle.expertTitle--h4` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.help__text` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructure__help` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructure__nav-btn` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructure__navigation` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructure__sec-title` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructures__header` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructures__text-left` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.infrastructures__text-right` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.link__item a` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.link__title` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.main-text` | — | 400 | 18 → 18 | 16 → 18 | -2 / +0 |
| `.main-text--mono` | IBM Plex Mono | — | 16 → 18 | 16 → 18 | ✓ |
| `.paper-aside__text` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.paper__section-title` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.person-card__position` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.popular-requests__tags` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.popular-requests__text` | — | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.quote__position` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.riskCustom-select__link` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.stories__suptitle` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.story-card__data` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.storyAside__title` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `.storySlider__nav-btn` | IBM Plex Mono | 400 | 16 → 18 | 16 → 18 | ✓ |
| `body` | IBM Plex Mono | 400 | 18 → 18 | 16 → 18 | -2 / +0 |
| `html` | IBM Plex Mono | 400 | 18 → 18 | 16 → 18 | -2 / +0 |

## `--step-h3` — 19 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.heading--h3` | Noto Serif | 400 | 17 → 24 | 15 → 22 | -2 / -2 |
| `.footer__subtitle` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.footer__title` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.help-form__text` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.hero__link-item` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.hero__list-link` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.hero__text` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.info__info-text` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.info__link` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.infrastructures-hero__text` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.main-text--monoBig` | IBM Plex Mono | — | 15 → 22 | 15 → 22 | ✓ |
| `.main-text--ukraineBig` | e-Ukraine | 300 | 15 → 22 | 15 → 22 | ✓ |
| `.main-title--h3` | — | — | 15 → 22 | 15 → 22 | ✓ |
| `.pagination__numbers` | — | — | 16 → 22 | 15 → 22 | -1 / +0 |
| `.papers-hero__text` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.search-hero__column input` | e-Ukraine | 300 | 15 → 22 | 15 → 22 | ✓ |
| `.search-hero__column label` | — | 300 | 13 → 22 | 15 → 22 | +2 / +0 |
| `.search__text` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |
| `.stories__navigation` | IBM Plex Mono | 400 | 15 → 22 | 15 → 22 | ✓ |

## `--step-text1` — 29 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.aside__lang-text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.aside__link` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.aside__title` | IBM Plex Mono | 400 | 13 → 18 | 14 → 18 | +1 / +0 |
| `.expert-card__subtitle` | — | 400 | 15 → 18 | 14 → 18 | -1 / +0 |
| `.expert-card__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.expertParagraph` | IBM Plex Mono | 400 | 14 → 18 | 14 → 18 | ✓ |
| `.footer__link` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.infrastructure__sec-text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.infrastructure__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.infrastructures-card__right` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.infrastructures-card__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.list-card__price` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.list-card__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.loader__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.main-text--ukraine` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.nothing__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.paper .paragraph` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.paper-card__right-text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.paper__section-text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.person-card__link` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.project-card__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.quote__name` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.search-hero .input_filled + label` | — | — | 12 → 18 | 14 → 18 | +2 / +0 |
| `.search-hero__column input:focus + label` | — | — | 12 → 18 | 14 → 18 | +2 / +0 |
| `.stories__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.story .paragraph` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.story-card__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.storyAside__text` | e-Ukraine | 300 | 14 → 18 | 14 → 18 | ✓ |
| `.tag` | IBM Plex Mono | 400 | 13 → 18 | 14 → 18 | +1 / +0 |

## `--step-text2` — 1 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.tag__number` | — | 400 | 14 → 16 | 14 → 16 | ✓ |

## `--step-xs` — 10 селекторів

| Селектор | Шрифт | Вага | Живий моб. → десктоп | Крок моб. → десктоп | Δ |
|---|---|---|---|---|---|
| `.image__figcaption` | IBM Plex Mono | 400 | 14 → 14 | 14 → 15 | +0 / +1 |
| `.storyAside__add-text` | — | 400 | 14 → 14 | 14 → 15 | +0 / +1 |
| `.breadcrumbs span` | — | 400 | 12 → 12 | 14 → 15 | +2 / +3 |
| `.breadcrumbs__divider` | — | 400 | 12 → 12 | 14 → 15 | +2 / +3 |
| `.breadcrumbs__link` | — | 400 | 12 → 12 | 14 → 15 | +2 / +3 |
| `.column .input_filled + label` | — | — | 12 → 12 | 14 → 15 | +2 / +3 |
| `.column input:focus + label` | — | — | 12 → 12 | 14 → 15 | +2 / +3 |
| `.column textarea:focus + label` | — | — | 12 → 12 | 14 → 15 | +2 / +3 |
| `.column__counter` | — | — | 12 → 12 | 14 → 15 | +2 / +3 |
| `.column__err-text` | — | — | 12 → 12 | 14 → 15 | +2 / +3 |

## Рішення щодо розбіжностей (обрала Поліна)

| Група | Було на живому сайті | Рішення |
|---|---|---|
| Навігаційний рядок (breadcrumbs) і дрібні підписи: лічильник символів, підписи полів, текст помилки | 12px | **14px на всіх екранах** (як у React-сайті, `--text-breadcrumbs: 14px`); решта дрібних підписів: `--step-xs` (14 → 15). Окремого кроку 12px не додаємо. |
| Меню в шапці й пагінація | 22px на всіх екранах | **Завжди 22px**: окремий токен `--text-nav: 22px` |
| Основний текст (`body`, `.main-text`) | 18px усюди | **`--step-md` (16 → 18)** |
| «404» (`.errors__title`), `.font-small` (48), `.font-mini` (36) | 120–160 / 48 / 36 | **Окремі токени** (display); `.font-small` → `--step-3xl`, `.font-mini` → `--step-2xl` |
| Заголовок форми `.help-form__title` | 32 → 36 | **`--step-h2` (20 → 36)** |
| Підзаголовок `.heading--h3` | 17 → 24 | **`--step-xl` (24 → 28)** |
