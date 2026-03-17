import { Component, inject, input } from "@angular/core";
import { TabState } from "./tab-state";

@Component({
    selector: "[app-tab]",
    host: {
        "[class.tab-header]": "true",
        "[class.active]": "isActive()",
        "[attr.data-tab]": "tab()",
    },
    template: `
    <button [attr.data-tab]="tab()" (click)="tabState.setActiveTab(tab())">
        <ng-content />
    </button>
    `,
})
export class Tab {
    protected readonly tabState = inject(TabState);
    
    tab = input.required<string>({ alias: "app-tab" });
    
    protected readonly isActive = this.tabState.isActive(this.tab);
}