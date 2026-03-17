import { Component, effect, inject, input } from "@angular/core";
import { TabState } from "./tab-state";

@Component({
    selector: "app-tab-group",
    template: `
    <section class="tab-group">
        <ng-content />
    </section>`,
    providers: [TabState]
})
export class TabGroup {
    private readonly tabState = inject(TabState);

    default = input.required<string>();

    constructor() {
        effect(() => this.tabState.setDefaultTab(this.default()));
    }
}