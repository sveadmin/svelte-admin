import type {
  Component
} from 'svelte'

import type {
  SveadminComponent,
} from '$lib/types.js'

import type {
  joinerFunction,
  maskPartReducerFunction,
} from '$lib/cluster/index.js';

import type {
  NumberDisplayProps,
} from '$lib/number-display/index.js';

import {
  TextInput,
} from '$lib/text-input/index.js'

import type {
  TextInputProps,
} from '$lib/text-input/index.js'

export const COMPONENT_NUMBER_INPUT = 'number-input'

export const COMPONENT_NUMBER_WRAPPED_INPUT = 'number-wrapped-input'

export interface ComponentNumberInput extends SveadminComponent<
  typeof COMPONENT_NUMBER_INPUT,
  Component<NumberInputProps>,
  undefined,
  NumberInputProps
>
{
}

export interface ComponentNumberWrappedInput extends SveadminComponent<
  typeof COMPONENT_NUMBER_WRAPPED_INPUT,
  Component<NumberWrappedInputProps>,
  undefined,
  NumberWrappedInputProps
>
{
}

export const DECIMAL_SEPARATOR_CONVERTER : {[key: string] : string}= {
  '.': ',',
  ',': '.'
}

export interface NumberInputProps extends Omit<TextInputProps, 'componentConfig'>,
  Omit<NumberDisplayProps, 'componentConfig'>
{
  childrenConfig?: {
    0?: TextInputProps,
    1?: TextInputProps,
    digit?: TextInputProps,
    fraction?: TextInputProps,
  },
  componentConfig?: {
    0?: TextInput,
    1?: TextInput,
    digit?: TextInput,
    fraction?: TextInput,
  },
  decimalSeparator?: string;
  digits?: number;
  fractionDigits?: number;
  isClearButtonEnabled?: boolean;
  isCopyButtonEnabled?: boolean;
  isIncorrectDecimalSeparatorAllowed?: boolean;
  joiner?: joinerFunction;
  maskPartReducer?: maskPartReducerFunction;
  precisionDigits?: number;
  // thousandSeparator?: number;
  value?: number | null;
}

export interface NumberWrappedInputProps extends Omit<NumberInputProps, 'componentConfig'> 
{
  componentConfig?: {
    0?: TextInputProps,
    1?: TextInputProps,
    2?: NumberInputProps,
    digit?: TextInput,
    fraction?: TextInput,
    container?: ComponentNumberInput,
  }
}