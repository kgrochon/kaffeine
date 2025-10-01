import { Dispatch, ReactNode, SetStateAction } from "react";

export interface HeaderProps {
    setTab: Dispatch<SetStateAction<string>>;
    currentTab: string;
}

export interface Tab {
    name: string;
}

export interface PageProps {
    children: ReactNode;
    name: string;
}

export type UnderlineType = {
    width: number;
    left: number;
    visible: boolean;
}