const MENTION_COMPONENT = 'SocialRobotMention';
const MENTION_BEFORE_SECTION = 3;

const shiftHeadings = (node, offset) => {
  if (node.type === 'heading') node.depth -= offset;
  node.children?.forEach((child) => shiftHeadings(child, offset));
};

/**
 * Prepares a post body for the blog template.
 *
 * - Posts open their sections with either `#` or `##`. Shift them so the top
 *   level is always `#`, which the template renders as h2 under the title.
 * - Insert the SocialRobot mention before the third section, or at the end of
 *   posts too short to have one.
 */
export default function remarkPostBody() {
  return (tree) => {
    const headings = tree.children.filter((node) => node.type === 'heading');
    if (headings.length > 0) {
      const topDepth = Math.min(...headings.map((node) => node.depth));
      if (topDepth > 1) shiftHeadings(tree, topDepth - 1);
    }

    const sections = headings.filter((node) => node.depth === 1);
    const target = sections[MENTION_BEFORE_SECTION - 1];
    const index = target ? tree.children.indexOf(target) : tree.children.length;

    tree.children.splice(index, 0, {
      type: 'mdxJsxFlowElement',
      name: MENTION_COMPONENT,
      attributes: [],
      children: [],
    });
  };
}
