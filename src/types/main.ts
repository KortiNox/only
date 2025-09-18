export interface IEvents {
  year: string;
  event: string;
}

export interface ITimelineItem {
  id: number;
  title: string;
  yearRange: [number, number];
  events: IEvents[];
}

export interface IDot {
  active: boolean;
  positon: {
    x: number;
    y: number;
  };
  totalRotation: number;
  index: number;
  currentEvent: number;
  totalEvents: number;
  event: ITimelineItem;
}
