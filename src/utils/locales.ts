import {
    filterFuzzySearchRecords,
    getMatchSegments,
    type FuzzySearchRecord,
    type MatchSegment
} from './fuzzy';

export const DEFAULT_RESET_LOCALE = 'en-US';

export interface LocaleOption {
    value: string;
    displayName: string;
    description: string;
    searchText: string;
    sortText: string;
}

interface CommonLocale {
    value: string;
    description: string;
    searchText: string;
}

const COMMON_LOCALES: CommonLocale[] = [
    { value: 'en-US', description: '英语（美国）', searchText: 'english united states usa us america' },
    { value: 'en-CA', description: '英语（加拿大）', searchText: 'english canada canadian ca' },
    { value: 'en-GB', description: '英语（英国）', searchText: 'english united kingdom great britain uk gb' },
    { value: 'fr-FR', description: '法语（法国）', searchText: 'french france francais' },
    { value: 'fr-CA', description: '法语（加拿大）', searchText: 'french canada canadian quebec francais' },
    { value: 'de-DE', description: '德语（德国）', searchText: 'german germany deutsch deutschland' },
    { value: 'es-ES', description: '西班牙语（西班牙）', searchText: 'spanish spain espanol espana' },
    { value: 'es-MX', description: '西班牙语（墨西哥）', searchText: 'spanish mexico mexican espanol' },
    { value: 'ja-JP', description: '日语（日本）', searchText: 'japanese japan nihongo' },
    { value: 'ko-KR', description: '韩语（韩国）', searchText: 'korean korea hangul' },
    { value: 'zh-CN', description: '中文（简体，中国）', searchText: 'chinese china simplified mandarin' },
    { value: 'zh-TW', description: '中文（繁体，台湾）', searchText: 'chinese taiwan traditional mandarin' },
    { value: 'pt-BR', description: '葡萄牙语（巴西）', searchText: 'portuguese brazil brasil portugues' },
    { value: 'it-IT', description: '意大利语（意大利）', searchText: 'italian italy italiano' },
    { value: 'nl-NL', description: '荷兰语（荷兰）', searchText: 'dutch netherlands nederland nederlands' },
    { value: 'sv-SE', description: '瑞典语（瑞典）', searchText: 'swedish sweden svenska' },
    { value: 'pl-PL', description: '波兰语（波兰）', searchText: 'polish poland polski' },
    { value: 'ru-RU', description: '俄语（俄罗斯）', searchText: 'russian russia russkiy' },
    { value: 'hi-IN', description: '印地语（印度）', searchText: 'hindi india devanagari' },
    { value: 'ar-SA', description: '阿拉伯语（沙特阿拉伯）', searchText: 'arabic saudi arabia' }
];

const DEFAULT_LOCALE_OPTION: LocaleOption = {
    value: DEFAULT_RESET_LOCALE,
    displayName: DEFAULT_RESET_LOCALE,
    description: '重置时间的默认地区',
    searchText: 'default english united states usa us america reset timestamp',
    sortText: `0000 ${DEFAULT_RESET_LOCALE}`
};

export function canonicalizeLocale(locale: string): string | null {
    const trimmed = locale.trim();
    if (!trimmed) {
        return null;
    }

    try {
        const canonical = Intl.getCanonicalLocales(trimmed)[0];
        if (!canonical || Intl.DateTimeFormat.supportedLocalesOf([canonical]).length === 0) {
            return null;
        }

        return canonical;
    } catch {
        return null;
    }
}

export function getSystemLocale(): string | null {
    const locale = Intl.DateTimeFormat().resolvedOptions().locale;
    return typeof locale === 'string' ? canonicalizeLocale(locale) : null;
}

export function isValidLocale(locale: string): boolean {
    return canonicalizeLocale(locale) !== null;
}

// A System or Configured row takes the place of the common row for its
// locale, so it keeps that row's keywords: 'uk' still finds en-GB when en-GB
// is the system or configured locale
function getCommonLocaleKeywords(locale: string): string {
    return COMMON_LOCALES.find(common => common.value === locale)?.searchText ?? '';
}

function createSystemLocaleOption(systemLocale: string): LocaleOption {
    return {
        value: systemLocale,
        displayName: `系统 (${systemLocale})`,
        description: '当前系统的地区',
        searchText: `system current local machine runtime ${systemLocale} ${getCommonLocaleKeywords(systemLocale)}`.trimEnd(),
        sortText: `0001 ${systemLocale}`
    };
}

function createCommonLocaleOption(locale: CommonLocale, sortIndex: number): LocaleOption {
    return {
        value: locale.value,
        displayName: locale.value,
        description: locale.description,
        searchText: locale.searchText,
        sortText: `${(sortIndex + 2).toString().padStart(4, '0')} ${locale.value}`
    };
}

function createConfiguredLocaleOption(locale: string): LocaleOption {
    return {
        value: locale,
        displayName: locale,
        description: '已配置的地区',
        searchText: `configured current ${locale} ${getCommonLocaleKeywords(locale)}`.trimEnd(),
        sortText: `0002 ${locale}`
    };
}

function createCustomLocaleOption(locale: string): LocaleOption {
    return {
        value: locale,
        displayName: `使用 ${locale}`,
        description: '自定义地区',
        searchText: `custom typed ${locale}`,
        sortText: `0000 ${locale}`
    };
}

function appendUniqueLocale(options: LocaleOption[], option: LocaleOption): void {
    if (!options.some(existing => existing.value === option.value)) {
        options.push(option);
    }
}

export function getLocaleOptions(currentLocale?: string): LocaleOption[] {
    const options = [DEFAULT_LOCALE_OPTION];
    const systemLocale = getSystemLocale();

    if (systemLocale && systemLocale !== DEFAULT_RESET_LOCALE) {
        appendUniqueLocale(options, createSystemLocaleOption(systemLocale));
    }

    const configuredLocale = currentLocale ? canonicalizeLocale(currentLocale) : null;
    if (configuredLocale && configuredLocale !== DEFAULT_RESET_LOCALE && configuredLocale !== systemLocale) {
        appendUniqueLocale(options, createConfiguredLocaleOption(configuredLocale));
    }

    COMMON_LOCALES
        .map(createCommonLocaleOption)
        .forEach((option) => {
            appendUniqueLocale(options, option);
        });

    return options;
}

export function filterLocaleOptions(options: LocaleOption[], query: string): LocaleOption[] {
    const records: FuzzySearchRecord<LocaleOption>[] = options.map(option => ({
        item: option,
        name: option.displayName,
        type: option.value,
        description: option.description,
        searchText: `${option.displayName} ${option.description} ${option.value} ${option.searchText}`,
        sortText: option.sortText,
        secondarySortText: option.value
    }));
    const matches = filterFuzzySearchRecords(records, query);
    const canonicalQuery = canonicalizeLocale(query);

    if (!canonicalQuery || options.some(option => option.value === canonicalQuery)) {
        return matches;
    }

    // A typed tag the list doesn't offer comes first, after any locale that
    // lists the search as a keyword: 'uk' and 'ca' are there to find en-GB
    // and en-CA, though they also spell Ukrainian and Catalan
    const keyword = query.trim().toLowerCase();
    const isKeywordMatch = (option: LocaleOption): boolean => option.searchText.split(' ').includes(keyword);

    return [
        ...matches.filter(isKeywordMatch),
        createCustomLocaleOption(canonicalQuery),
        ...matches.filter(option => !isKeywordMatch(option))
    ];
}

export function getLocaleMatchSegments(text: string, query: string): MatchSegment[] {
    return getMatchSegments(text, query);
}
