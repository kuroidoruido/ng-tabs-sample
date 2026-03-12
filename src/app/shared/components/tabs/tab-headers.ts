import { Component } from "@angular/core";

@Component({
    selector: "[app-tab-headers]",
    host: {
        "[class.tab-headers]": "true",
    },
    template: `
    <nav class="tab-headers">
        <ul>
            <ng-content />
        </ul>
    </nav>`,
})
export class TabHeaders {}