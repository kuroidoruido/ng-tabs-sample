import { computed, Injectable, Signal, signal } from "@angular/core";

@Injectable()
export class TabState {
    private _defaultTab = signal<string | null>(null);
    private _activeTab = signal<string | null>(null);

    public setActiveTab(tabId: string) {
        this._activeTab.set(tabId ?? this._defaultTab());
    }

    public setDefaultTab(tabId: string) {
        this._defaultTab.set(tabId);

        if (this._activeTab() == null) {
            this._activeTab.set(tabId);
        }
    }

    public isActive(tabId: Signal<string>): Signal<boolean> {
        return computed(() => this._activeTab() === tabId());
    }
}