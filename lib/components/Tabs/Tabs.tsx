import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Children, createContext, isValidElement, type ReactNode, useContext, useMemo, useRef, useState } from "react";
import "./Tabs.css";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/utils";

type TabValue = TabsPrimitive.Tab.Value;

const TabsValueContext = createContext<TabValue | undefined>(undefined);

function Tabs({
  className,
  orientation = "horizontal",
  value,
  defaultValue,
  onValueChange,
  ...props
}: TabsPrimitive.Root.Props) {
  // Mirror the active value so the mobile dropdown can display it, while leaving Base UI in charge of state.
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
  label: ReactNode;
  disabled: boolean;
}

function collectTabOptions(children: ReactNode): TabOption[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<TabsPrimitive.Tab.Props>(child) || child.props.value === undefined) return [];
    return [{ value: child.props.value, label: child.props.children as ReactNode, disabled: !!child.props.disabled }];
  });
}

export interface TabsListProps extends TabsPrimitive.List.Props {
  /** Replace the tab buttons with a dropdown and previous/next buttons at mobile widths. Defaults to `true`. */
  collapseOnMobile?: boolean;
}

function TabsList({ className, children, collapseOnMobile = true, ...props }: TabsListProps) {
  const isMobile = useIsMobile();
  const listRef = useRef<HTMLDivElement>(null);
  const currentValue = useContext(TabsValueContext);
  const options = useMemo(() => collectTabOptions(children), [children]);
  const collapsed = collapseOnMobile && isMobile && options.length > 0;

  // Activate through the real tab so Base UI handles state, disabled tabs and `onValueChange` details.
  const selectTab = (nextValue: TabValue) => {
    const index = options.findIndex((option) => option.value === nextValue);
    const tabs = listRef.current?.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]');
    tabs?.[index]?.click();
  };

  const step = (direction: 1 | -1) => {
    const enabled = options.filter((option) => !option.disabled || option.value === currentValue);
    if (enabled.length < 2) return;
    const currentIndex = enabled.findIndex((option) => option.value === currentValue);
    const nextIndex = (currentIndex + direction + enabled.length) % enabled.length;
    selectTab(enabled[nextIndex].value);
  };

  const canStep = options.filter((option) => !option.disabled).length > 1;

  return (
    <>
      {collapsed && (
        <div className="tabs-mobile-nav" data-slot="tabs-mobile-nav">
          <Button
            aria-label="Previous tab"
            disabled={!canStep}
            onClick={() => step(-1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <ChevronLeftIcon />
          </Button>
          <Select
            items={options.map(({ value, label }) => ({ value, label }))}
            onValueChange={(nextValue) => {
              if (nextValue !== null && nextValue !== currentValue) selectTab(nextValue);
            }}
            value={currentValue}
          >
            <SelectTrigger aria-label="Select tab" className="tabs-mobile-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem disabled={option.disabled} key={String(option.value)} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            aria-label="Next tab"
            disabled={!canStep}
            onClick={() => step(1)}
            size="icon"
            type="button"
            variant="outline"
          >
            <ChevronRightIcon />
          </Button>
        </div>
      )}
      <TabsPrimitive.List
        className={cn(
          "tabs-list group-data-horizontal/tabs:h-9 group/tabs-list group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
          className,
        )}
        data-slot="tabs-list"
        hidden={collapsed}
        ref={listRef}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    </>
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      className={cn(
        "tabs-trigger group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start",
        "group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5",
        className,
      )}
      data-slot="tabs-trigger"
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel className={cn("tabs-content", className)} data-slot="tabs-content" {...props} />;
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Content = TabsContent;

export { Tabs };
