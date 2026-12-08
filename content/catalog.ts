import {series,episodes} from './episodes';
import {concepts} from './inventory';
import type {Work} from './types';
// 작품 단위로 원문 대조표·회차·이미지를 묶는다. 새 원문은 별도 Work로 등록한다.
export const catalog:Work[]=[{series,episodes,concepts}];
