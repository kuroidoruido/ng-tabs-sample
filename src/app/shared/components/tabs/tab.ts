import { Component, input } from "@angular/core";

@Component({
    selector: "[app-tab]",
    host: {
        "[class.tab-header]": "true",
        "[attr.data-tab]": "tab()",
    },
    template: `
    <button [attr.data-tab]="tab()">
        <ng-content />
    </button>
    `,
})
export class Tab {
    tab = input.required<string>({ alias: "app-tab" });
}