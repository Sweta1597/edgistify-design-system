'use client';
import * as M from '@edgistify/design-system/web/react';
import { SiteHeader } from '@edgistify/design-system/web/react/Header';
import { Announcement } from '@edgistify/design-system/web/react/Announcement';
import { Prompt } from '@edgistify/design-system/web/react/Prompt';
import { ExpandOnScroll } from '@edgistify/design-system/web/react/Expand';
import { ShowcaseTabs } from '@edgistify/design-system/web/react/ShowcaseTabs';
import { ScrollCards } from '@edgistify/design-system/web/react/ScrollCards';
import { LoopHalo } from '@edgistify/design-system/web/react/LoopHalo';
import { HighlightMark } from '@edgistify/design-system/web/react/HighlightMark';
import { IsoIcon, ISO_ICONS } from '@edgistify/design-system/web/react/IsoIcon';
import { Button } from '@edgistify/design-system/core/react/Button';
import { Badge } from '@edgistify/design-system/core/react/Badge';
import { Icon } from '@edgistify/design-system/core/react/Icon';
import { Package, Warehouse, Truck, CalendarClock, Building, Layers, Sparkles, ArrowRight, Navigation, ShoppingCart, Boxes, ArrowLeftRight, MapPin, User } from '@edgistify/design-system/core/icons';
import { Example } from '@/components/Example';

/* Every marketing example renders inside the `.ed-mk` scope, exactly as a
   page would, so the sizes you see are the sizes the website ships. */
export function MarketingDemo(props) {
  return (
    <div className="ed-mk mk-demo">
      <Example {...props} scope={{ ...M, SiteHeader, Announcement, Prompt, ExpandOnScroll, ShowcaseTabs, ScrollCards, LoopHalo, HighlightMark, IsoIcon, ISO_ICONS, Button, Badge, Icon, Package, Warehouse, Truck, CalendarClock, Building, Layers, Sparkles, ArrowRight, Navigation, ShoppingCart, Boxes, ArrowLeftRight, MapPin, User }} />
    </div>
  );
}
