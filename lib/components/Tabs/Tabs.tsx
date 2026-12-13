import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Children,
  createContext,
  isValidElement,
  type ReactNode,
  useContext,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import "./Tabs.css";
import { Button } from "@/buttons";
import { SelectInput } from "@/forms/inputs/SelectInput";
import { cn } from "@/utils";
import { Badge } from "../Badge";

type TabValue = TabsPrimitive.Tab.Value;

// Base UI keeps the active value private, so Tabs mirrors it for Tabs.List's dropdown variant.
const TabsValueContext = createContext<TabValue | undefined>(undefined);

function Tabs({
  className,
  orientation = "horizontal",
  value,
  defaultValue,
  onValueChange,
  ...props
}: TabsPrimitive.Root.Props) {
  // Mirror the active value so the dropdown variant can display it, while leaving Base UI in charge of state.
  const [trackedValue, setTrackedValue] = useState<TabValue>(defaultValue ?? value ?? 0);
  const currentValue = value !== undefined ? value : trackedValue;

  const handleValueChange: TabsPrimitive.Root.Props["onValueChange"] = (nextValue, eventDetails) => {
    setTrackedValue(nextValue);
    onValueChange?.(nextValue, eventDetails);
  };

  return (
    <TabsValueContext.Provider value={currentValue}>
      <TabsPrimitive.Root
        className={cn("tabs group/tabs", className)}
        data-orientation={orientation}
        data-slot="tabs"
        defaultValue={defaultValue}
        onValueChange={handleValueChange}
        orientation={orientation}
        value={value}
        {...(orientation === "vertical" && { "data-vertical": true })}
        {...(orientation === "horizontal" && { "data-horizontal": true })}
        {...props}
      />
    </TabsValueContext.Provider>
  );
}

interface TabOption {
  value: TabValue;
  label: string;
  disabled: boolean;
}

function textContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textContent).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textContent(node.props.children);
  return "";
}

function collectTabOptions(children: ReactNode): TabOption[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<TabsTriggerProps>(child) || child.props.value === undefined) return [];
    const { value, children, count, disabled } = child.props;
    const label = textContent(children as ReactNode).trim() || String(value);
    return [{ value, label: count === undefined ? label : `${label} (${count})`, disabled: !!disabled }];
  });
}

export type TabsListVariant = "default" | "dropdown";

export interface TabsListProps extends TabsPrimitive.List.Props {
  /** `dropdown` replaces the tab buttons with a dropdown and previous/next buttons. Defaults to `default`. */
  variant?: TabsListVariant;
}

function TabsList({ className, children, variant = "default", ...props }: TabsListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const selectId = useId();
  const currentValue = useContext(TabsValueContext);
  const options = useMemo(() => collectTabOptions(children), [children]);
  const collapsed = variant === "dropdown" && options.length > 0;

  const currentIndex = options.findIndex((option) => option.value === currentValue);

  // Activate through the real tab so Base UI handles state, disabled tabs and `onValueChange` details.
  const selectTab = (index: number) => {
    if (index === currentIndex) return;
    listRef.current?.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]')[index]?.click();
  };

  const enabledIndexes = options.flatMap((option, index) => (option.disabled ? [] : [index]));
  const canStep = enabledIndexes.length > 1;

  const step = (direction: 1 | -1) => {
    if (!canStep) return;
    const total = options.length;
    for (let offset = 1; offset < total; offset++) {
      const index = (currentIndex + direction * offset + total) % total;
      if (!options[index].disabled) return selectTab(index);
    }
  };

  return (
    <>
      {collapsed && (
        <div className="tabs-dropdown-nav" data-slot="tabs-dropdown-nav">
          <Button
            aria-label="Previous tab"
            asIcon
            disabled={!canStep}
            icon={<ChevronLeftIcon />}
            onClick={() => step(-1)}
            variant="input"
          />
          <SelectInput
            aria-label="Select tab"
            className="tabs-dropdown-select"
            id={selectId}
            name=""
            onChange={(nextIndex) => {
              if (nextIndex !== null) selectTab(Number(nextIndex));
            }}
            options={options.map((option, index) => ({
              value: String(index),
              label: option.label,
              disabled: option.disabled,
            }))}
            value={currentIndex === -1 ? null : String(currentIndex)}
          />
          <Button
            aria-label="Next tab"
            asIcon
            disabled={!canStep}
            icon={<ChevronRightIcon />}
            onClick={() => step(1)}
            variant="input"
          />
        </div>
      )}
      <TabsPrimitive.List
        className={cn(
          "tabs-list group-data-horizontal/tabs:h-9 group/tabs-list group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
          className,
        )}
        data-slot="tabs-list"
        data-variant={variant}
        hidden={collapsed}
        ref={listRef}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    </>
  );
}

export interface TabsTriggerProps extends TabsPrimitive.Tab.Props {
  /** Shown as a badge next to the label when provided. */
  count?: number;
}

function TabsTrigger({ className, count, children, ...props }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Tab
      className={cn(
        "tabs-trigger group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start",
        "group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5",
        className,
      )}
      data-slot="tabs-trigger"
      {...props}
    >
      {children}
      {count !== undefined && <Badge className="tabs-trigger-count" label={String(count)} size="xs" variant="muted" />}
    </TabsPrimitive.Tab>
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel className={cn("tabs-content", className)} data-slot="tabs-content" {...props} />;
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Content = TabsContent;

export { Tabs };
