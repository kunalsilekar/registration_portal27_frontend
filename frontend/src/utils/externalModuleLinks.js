const externalModuleUrls = {
  'rock-o-phonix': 'https://rocko.alcheringa.co.in',
  'parliamentary-debate': 'https://pd.alcheringa.co.in',
  'vogue-nation': 'https://voguenation.alcheringa.co.in',
};

const normalizeKey = (value) =>
  String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const getExternalModuleUrl = (module) => {
  const name = typeof module === 'string'
    ? module
    : module?.module_query_name_without_spaces_all_small || module?.queryName || module?.module || module?.category || module?.name;
  return externalModuleUrls[normalizeKey(name)] || null;
};

export const getExternalCompetitionUrl = (competition) => {
  const name = competition?.event_name || competition?.name || competition?.competetion || competition?.title;
  const directUrl = externalModuleUrls[normalizeKey(name)];
  if (directUrl) return directUrl;

  const module = competition?.module;
  const moduleName = module && typeof module === 'object'
    ? module.module_query_name_without_spaces_all_small || module.module || module.name
    : competition?.module_query_name_without_spaces_all_small || competition?.module_name || competition?.moduleName || module;
  return getExternalModuleUrl(moduleName);
};