import _ from 'lodash';

export function parseBoolean(value: any): boolean {
  if (_.isBoolean(value)) return value;
  if (_.isString(value)) {
    const normalized = _.toLower(value);
    return normalized === 'true' || normalized === '1';
  }
  return false;
}