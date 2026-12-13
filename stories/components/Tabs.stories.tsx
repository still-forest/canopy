import { sampleLongText, sampleParagraphText, sampleText } from "@stories/support/sampleText";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "@/components";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="tab_1">
      <Tabs.List>
        <Tabs.Trigger value="tab_1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab_2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab_3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab_1">{sampleParagraphText}</Tabs.Content>
      <Tabs.Content value="tab_2">{sampleText}</Tabs.Content>
      <Tabs.Content value="tab_3">{sampleLongText}</Tabs.Content>
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="tab_1" orientation="vertical">
      <Tabs.List>
        <Tabs.Trigger value="tab_1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab_2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab_3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab_1">{sampleParagraphText}</Tabs.Content>
      <Tabs.Content value="tab_2">{sampleText}</Tabs.Content>
      <Tabs.Content value="tab_3">{sampleLongText}</Tabs.Content>
    </Tabs>
  ),
};

export const OtherDefaultTab: Story = {
  render: () => (
    <Tabs defaultValue="tab_3" orientation="vertical">
      <Tabs.List>
        <Tabs.Trigger value="tab_1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab_2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab_3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab_1">{sampleParagraphText}</Tabs.Content>
      <Tabs.Content value="tab_2">{sampleText}</Tabs.Content>
      <Tabs.Content value="tab_3">{sampleLongText}</Tabs.Content>
    </Tabs>
  ),
};

export const Dropdown: Story = {
  render: () => (
    <Tabs defaultValue="tab_1">
      <Tabs.List variant="dropdown">
        <Tabs.Trigger value="tab_1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab_2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger disabled value="tab_3">
          Tab 3 (disabled)
        </Tabs.Trigger>
        <Tabs.Trigger value="tab_4">Tab 4</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab_1">{sampleParagraphText}</Tabs.Content>
      <Tabs.Content value="tab_2">{sampleText}</Tabs.Content>
      <Tabs.Content value="tab_3">{sampleLongText}</Tabs.Content>
      <Tabs.Content value="tab_4">{sampleParagraphText}</Tabs.Content>
    </Tabs>
  ),
};

export const WithCounts: Story = {
  render: () => (
    <Tabs defaultValue="inbox">
      <Tabs.List>
        <Tabs.Trigger count={12} value="inbox">
          Inbox
        </Tabs.Trigger>
        <Tabs.Trigger count={0} value="drafts">
          Drafts
        </Tabs.Trigger>
        <Tabs.Trigger value="archive">Archive</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="inbox">{sampleParagraphText}</Tabs.Content>
      <Tabs.Content value="drafts">{sampleText}</Tabs.Content>
      <Tabs.Content value="archive">{sampleLongText}</Tabs.Content>
    </Tabs>
  ),
};

export const DropdownWithCounts: Story = {
  render: () => (
    <Tabs defaultValue="inbox">
      <Tabs.List variant="dropdown">
        <Tabs.Trigger count={12} value="inbox">
          Inbox
        </Tabs.Trigger>
        <Tabs.Trigger count={0} value="drafts">
          Drafts
        </Tabs.Trigger>
        <Tabs.Trigger count={3} disabled value="spam">
          Spam
        </Tabs.Trigger>
        <Tabs.Trigger value="archive">Archive</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="inbox">{sampleParagraphText}</Tabs.Content>
      <Tabs.Content value="drafts">{sampleText}</Tabs.Content>
      <Tabs.Content value="spam">{sampleLongText}</Tabs.Content>
      <Tabs.Content value="archive">{sampleLongText}</Tabs.Content>
    </Tabs>
  ),
};
