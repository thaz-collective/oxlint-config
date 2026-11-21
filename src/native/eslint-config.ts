import type { DummyRuleMap } from 'oxlint';

/**
 * List of Correctness Rules for ESLint
 */
export const eslintCorrectnessRules = [
  'constructor-super',
  'for-direction',
  'getter-return',
  'no-async-promise-executor',
  'no-caller',
  'no-class-assign',
  'no-compare-neg-zero',
  'no-cond-assign',
  'no-const-assign',
  'no-constant-binary-expression',
  'no-constant-condition',
  'no-control-regex',
  'no-debugger',
  'no-delete-var',
  'no-dupe-class-members',
  'no-dupe-else-if',
  'no-dupe-keys',
  'no-duplicate-case',
  'no-empty-character-class',
  'no-empty-pattern',
  'no-empty-static-block',
  'no-eval',
  'no-ex-assign',
  'no-extra-boolean-cast',
  'no-func-assign',
  'no-global-assign',
  'no-import-assign',
  'no-invalid-regexp',
  'no-irregular-whitespace',
  'no-iterator',
  'no-loss-of-precision',
  'no-misleading-character-class',
  'no-new-native-nonconstructor',
  'no-nonoctal-decimal-escape',
  'no-obj-calls',
  'no-self-assign',
  'no-setter-return',
  'no-shadow-restricted-names',
  'no-sparse-arrays',
  'no-this-before-super',
  'no-unassigned-vars',
  'no-unreachable',
  'no-unsafe-finally',
  'no-unsafe-negation',
  'no-unsafe-optional-chaining',
  'no-unused-expressions',
  'no-unused-labels',
  'no-unused-private-class-members',
  'no-unused-vars',
  'no-useless-backreference',
  'no-useless-catch',
  'no-useless-escape',
  'no-useless-rename',
  'no-with',
  'require-yield',
  'use-isnan',
  'valid-typeof',
] as const;

/**
 * Correctness Rule Map for ESLint - Error By Default with customizations for projects
 */
export const eslintCorrectnessDummyRuleMap = eslintCorrectnessRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['error'];

  return accumulator;
}, {});

/**
 * List of Nursery Rules for ESLint
 */
export const eslintNurseryRules = [
  'no-restricted-exports',
  'no-undef',
  'no-unreachable-loop',
  'no-useless-assignment',
] as const;

/**
 * Nursery Rule Map for ESLint - Off By Default with customizations for projects
 */
export const eslintNurseryDummyRuleMap = eslintNurseryRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['off'];

  return accumulator;
}, {});

/**
 * List of Pedantic Rules for ESLint
 */
export const eslintPedanticRules = [
  'accessor-pairs',
  'array-callback-return',
  'eqeqeq',
  'max-classes-per-file',
  'max-depth',
  'max-lines',
  'max-lines-per-function',
  'max-nested-callbacks',
  'no-array-constructor',
  'no-case-declarations',
  'no-constructor-return',
  'no-else-return',
  'no-fallthrough',
  'no-inline-comments',
  'no-inner-declarations',
  'no-lonely-if',
  'no-loop-func',
  'no-negated-condition',
  'no-new-wrappers',
  'no-object-constructor',
  'no-promise-executor-return',
  'no-prototype-builtins',
  'no-redeclare',
  'no-self-compare',
  'no-throw-literal',
  'no-useless-return',
  'no-warning-comments',
  'prefer-promise-reject-errors',
  'radix',
  'require-await',
  'require-unicode-regexp',
  'sort-vars',
  'symbol-description',
] as const;

/**
 * Pedantic Rule Map for ESLint - Off By Default with customizations for projects
 */
export const eslintPedanticDummyRuleMap = eslintPedanticRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['off'];

  if (current === 'accessor-pairs') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'array-callback-return') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'eqeqeq') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-array-constructor') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-case-declarations') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-constructor-return') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-else-return') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-fallthrough') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-inline-comments') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-inner-declarations') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-lonely-if') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-loop-func') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-negated-condition') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-new-wrappers') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-object-constructor') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-promise-executor-return') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-prototype-builtins') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-redeclare') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-self-compare') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-useless-return') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-promise-reject-errors') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'radix') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'symbol-description') {
    accumulator[`eslint/${current}`] = ['error'];
  }

  return accumulator;
}, {});

/**
 * List of Perf Rules for ESLint
 */
export const eslintPerfRules = ['no-await-in-loop', 'no-useless-call'] as const;

/**
 * Perf Rule Map for ESLint - Error By Default with customizations for projects
 */
export const eslintPerfDummyRuleMap = eslintPerfRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['error'];

  return accumulator;
}, {});

/**
 * List of Restriction Rules for ESLint
 */
export const eslintRestrictionRules = [
  'class-methods-use-this',
  'complexity',
  'default-case',
  'no-alert',
  'no-bitwise',
  'no-console',
  'no-div-regex',
  'no-empty',
  'no-empty-function',
  'no-eq-null',
  'no-implicit-globals',
  'no-param-reassign',
  'no-plusplus',
  'no-proto',
  'no-regex-spaces',
  'no-restricted-globals',
  'no-restricted-imports',
  'no-restricted-properties',
  'no-sequences',
  'no-undefined',
  'no-use-before-define',
  'no-var',
  'no-void',
  'unicode-bom',
] as const;

/**
 * Restriction Rule Map for ESLint - Off By Default with customizations for projects
 */
export const eslintRestrictionDummyRuleMap = eslintRestrictionRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['off'];

  return accumulator;
}, {});

/**
 * List of Style Rules for ESLint
 */
export const eslintStyleRules = [
  'arrow-body-style',
  'capitalized-comments',
  'curly',
  'default-case-last',
  'default-param-last',
  'func-name-matching',
  'func-names',
  'func-style',
  'grouped-accessor-pairs',
  'guard-for-in',
  'id-denylist',
  'id-length',
  'id-match',
  'init-declarations',
  'logical-assignment-operators',
  'max-params',
  'max-statements',
  'new-cap',
  'no-continue',
  'no-duplicate-imports',
  'no-extra-label',
  'no-implicit-coercion',
  'no-label-var',
  'no-labels',
  'no-lone-blocks',
  'no-magic-numbers',
  'no-multi-assign',
  'no-multi-str',
  'no-nested-ternary',
  'no-new-func',
  'no-return-assign',
  'no-script-url',
  'no-template-curly-in-string',
  'no-ternary',
  'no-useless-computed-key',
  'object-shorthand',
  'one-var',
  'operator-assignment',
  'prefer-arrow-callback',
  'prefer-const',
  'prefer-destructuring',
  'prefer-exponentiation-operator',
  'prefer-named-capture-group',
  'prefer-numeric-literals',
  'prefer-object-has-own',
  'prefer-object-spread',
  'prefer-regex-literals',
  'prefer-rest-params',
  'prefer-spread',
  'prefer-template',
  'sort-imports',
  'sort-keys',
  'vars-on-top',
  'yoda',
] as const;

/**
 * Style Rule Map for ESLint - Off By Default with customizations for projects
 */
export const eslintStyleDummyRuleMap = eslintStyleRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['off'];

  // if (current === 'arrow-body-style') {
  //   accumulator[`eslint/${current}`] = ['error', 'always'];
  // }

  if (current === 'curly') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'default-case-last') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'default-param-last') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'func-names') {
    accumulator[`eslint/${current}`] = ['error'];
    // } else if (current === 'func-style') {
    //   accumulator[`eslint/${current}`] = ['error', 'declaration', {
    //     allowArrowFunctions: true,
    //     overrides: {
    //       namedExports: 'expression',
    //     },
    //   }];
  } else if (current === 'grouped-accessor-pairs') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'guard-for-in') {
    accumulator[`eslint/${current}`] = ['error'];
    // } else if (current === 'init-declarations') {
    //   accumulator[`eslint/${current}`] = ['error', 'always'];
    // } else if (current === 'max-params') {
    //   accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'new-cap') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-extra-label') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-implicit-coercion') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-label-var') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-lone-blocks') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-multi-assign') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-nested-ternary') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-new-func') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-return-assign') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-script-url') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-template-curly-in-string') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-ternary') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'no-useless-computed-key') {
    accumulator[`eslint/${current}`] = ['error'];
    // } else if (current === 'object-shorthand') {
    //   accumulator[`eslint/${current}`] = ['error', 'always'];
    // } else if (current === 'one-var') {
    //   accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'operator-assignment') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-arrow-callback') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-const') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-destructuring') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-exponentiation-operator') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-named-capture-group') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-numeric-literals') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-object-has-own') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-object-spread') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-regex-literals') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-rest-params') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-spread') {
    accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'prefer-template') {
    accumulator[`eslint/${current}`] = ['error'];
    // } else if (current === 'sort-imports') {
    //   accumulator[`eslint/${current}`] = ['error'];
  } else if (current === 'yoda') {
    accumulator[`eslint/${current}`] = [
      'error',
      'never',
      {
        exceptRange: true,
        onlyEquality: true,
      },
    ];
  }

  return accumulator;
}, {});

/**
 * List of Suspicious Rules for ESLint
 */
export const eslintSuspiciousRules = [
  'block-scoped-var',
  'no-extend-native',
  'no-extra-bind',
  'no-implied-eval',
  'no-new',
  'no-shadow',
  'no-underscore-dangle',
  'no-unexpected-multiline',
  'no-unmodified-loop-condition',
  'no-unneeded-ternary',
  'no-useless-concat',
  'no-useless-constructor',
  'preserve-caught-error',
] as const;

/**
 * Suspicious Rule Map for ESLint - Error By Default with customizations for projects
 */
export const eslintSuspiciousDummyRuleMap = eslintSuspiciousRules.reduce<DummyRuleMap>((accumulator, current) => {
  accumulator[`eslint/${current}`] = ['error'];

  return accumulator;
}, {});

/**
 * Rule Map for ESLint
 */
export const eslintRuleMap: DummyRuleMap = {
  ...eslintCorrectnessDummyRuleMap,
  ...eslintNurseryDummyRuleMap,
  ...eslintPedanticDummyRuleMap,
  ...eslintPerfDummyRuleMap,
  ...eslintRestrictionDummyRuleMap,
  ...eslintStyleDummyRuleMap,
  ...eslintSuspiciousDummyRuleMap,
};
