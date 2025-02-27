
import { isPackageType } from './packageTypes';

type PackageType = 'bosnia' | 'istanbul' | 'azerbaijan' | 'northernTurkey' | 'georgia' | 'albania' | 'armenia' | 'serbia' | 'default';

export const getPackageType = (title: string): PackageType => {
  if (isPackageType.bosnia(title)) return 'bosnia';
  if (isPackageType.istanbul(title)) return 'istanbul';
  if (isPackageType.azerbaijan(title)) return 'azerbaijan';
  if (isPackageType.northernTurkey(title)) return 'northernTurkey';
  if (isPackageType.georgia(title)) return 'georgia';
  if (isPackageType.albania(title)) return 'albania';
  if (isPackageType.armenia(title)) return 'armenia';
  if (isPackageType.serbia(title)) return 'serbia';
  return 'default';
};
