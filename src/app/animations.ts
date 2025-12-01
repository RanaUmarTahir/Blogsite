import { trigger, transition, style, animate, query, group } from '@angular/animations';

export const fadeSlideInOut = trigger('fadeSlideInOut', [
  transition('* <=> *', [
    query(':enter, :leave', [
      style({
        position: 'absolute',
        width: '100%',
        top: 0,
        left: 0,
      })
    ], { optional: true }),
    group([
      query(':leave', [
        animate('400ms ease', style({ opacity: 0, transform: 'translateX(-30px)' }))
      ], { optional: true }),
      query(':enter', [
        style({ opacity: 0, transform: 'translateX(30px)' }),
        animate('400ms ease', style({ opacity: 1, transform: 'translateX(0)' }))
      ], { optional: true })
    ])
  ])
]);
