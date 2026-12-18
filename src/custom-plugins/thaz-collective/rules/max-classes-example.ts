import { defineRule } from '@oxlint/plugins';

export const maxClassesExample = defineRule({
  meta: {
    type: 'problem',
    docs: {
      description:
        'This example was taken from the oxlint website to demo rules. Using dummy rule here to test packaging it',
    },
    messages: {
      wrongFactory: 'Dummy Rule that prevents 5 classes per file',
    },
  },
  createOnce(context) {
    // Define counter variable
    let classCount = 0;

    return {
      before() {
        // Reset counter before traversing AST of each file
        classCount = 0;
      },
      // Same as before
      ClassDeclaration(node) {
        classCount++;
        if (classCount === 6) {
          context.report({ message: 'Too many classes', node });
        }
      },
    };
  },
});
