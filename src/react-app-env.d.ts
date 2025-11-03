/// <reference types="react-scripts" />
import * as React from "react";

declare module "react-icons/fa" {
    export * from "react-icons/lib/fa";
}

declare module "react-icons" {
    export interface IconBaseProps extends React.SVGProps<SVGSVGElement> {
        size?: string | number;
        title?: string;
    }

    export type IconType = React.FC<IconBaseProps>;
}