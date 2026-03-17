import { Component, inject, input } from "@angular/core";
import { TabState } from "./tab-state";

@Component({
    selector: "[app-tab-content]",
    host: {
        "[class.tab-content]": "true",
        "[class.active]": "isActive()",
        "[attr.id]": "tab()",
    },
    template: "<ng-content />",
})
export class TabContent {
    protected readonly tabState = inject(TabState);
    
    tab = input.required<string>({ alias: "app-tab-content" });
    
    protected readonly isActive = this.tabState.isActive(this.tab);
}