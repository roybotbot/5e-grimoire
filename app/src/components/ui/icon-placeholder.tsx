import {
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  MoreHorizontalIcon,
  XIcon,
  type LucideProps,
} from "lucide-react";

const ICONS = {
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  MoreHorizontalIcon,
  XIcon,
};

type IconPlaceholderProps = LucideProps & {
  lucide: keyof typeof ICONS;
  tabler?: string;
  hugeicons?: string;
  phosphor?: string;
  remixicon?: string;
};

/* eslint-disable @typescript-eslint/no-unused-vars -- the other icon-library props are dropped on purpose */
// Signal components name icons for three libraries. Grimoire uses lucide only.
export function IconPlaceholder({
  lucide,
  tabler: _tabler,
  hugeicons: _hugeicons,
  phosphor: _phosphor,
  remixicon: _remixicon,
  ...props
}: IconPlaceholderProps) {
  const Icon = ICONS[lucide];
  return <Icon {...props} />;
}
