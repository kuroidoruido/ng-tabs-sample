import { Component, input } from "@angular/core";

@Component({
    selector: "[app-tab-content]",
    host: {
        "[class.tab-content]": "true",
        "[class.active]": "true",
        "[attr.id]": "tab()",
    },
    template: "<ng-content />",
})
export class TabContent {
    tab = input.required<string>({ alias: "app-tab-content" });
}