import { Component, input } from "@angular/core";

@Component({
    selector: "app-tab-group",
    template: `
    <section class="tab-group">
        <ng-content />
    </section>`,
})
export class TabGroup {
    default = input.required<string>();
}