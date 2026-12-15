
import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { PageHeaderComponent } from 'src/app/shared/ui/page-header/page-header.component';
import { CarouselComponent } from 'src/app/shared/ui/carousel/carousel.component';
import { ModalComponent } from 'src/app/shared/ui/modal/modal.component';

@Component({
  selector: 'app-draw',
  templateUrl: './draw.component.html',
  styleUrls: ['./draw.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [TranslateModule, PageHeaderComponent, CarouselComponent, ModalComponent]
})
export class DrawComponent {
  readonly isModalOpen = signal(false);
  selectedImage: { img: string; alt: string } | null = null;

  archGallery = [
    {
      title: 'Logos',
      images: [
        { url: 'assets/img/draw/draw_flamand_rose.jpg', img: 'assets/img/draw/draw_flamand_rose.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_red_panda.jpg', img: 'assets/img/draw/draw_red_panda.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_wolverine.jpg', img: 'assets/img/draw/draw_wolverine.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_miles_morales.jpg', img: 'assets/img/draw/draw_miles_morales.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_spiderman.jpg', img: 'assets/img/draw/draw_spiderman.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_batman.jpg', img: 'assets/img/draw/draw_batman.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_kung_fu_panda.jpg', img: 'assets/img/draw/draw_kung_fu_panda.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_yellow_labrador.jpg', img: 'assets/img/draw/draw_yellow_labrador.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_donald_duck.jpg', img: 'assets/img/draw/draw_donald_duck.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_bluejay.jpg', img: 'assets/img/draw/draw_bluejay.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_santaclaus.jpg', img: 'assets/img/draw/draw_santaclaus.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_elfe.jpg', img: 'assets/img/draw/draw_elfe.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_grinch.jpg', img: 'assets/img/draw/draw_grinch.jpg', alt: 'draw', width: 15, loaded: false},
        { url: 'assets/img/draw/draw_mufasa.jpg', img: 'assets/img/draw/draw_mufasa.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_elsa.jpg', img: 'assets/img/draw/draw_elsa.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_beauty_disney.jpg', img: 'assets/img/draw/draw_beauty_disney.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_anna_frozen.jpg', img: 'assets/img/draw/draw_anna_frozen.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_bird.jpg', img: 'assets/img/draw/draw_bird.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_lion.jpg', img: 'assets/img/draw/draw_lion.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_judy_hopps_zootopia.jpg', img: 'assets/img/draw/draw_judy_hopps_zootopia.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_nick_wilde_zootopia.jpg', img: 'assets/img/draw/draw_nick_wilde_zootopia.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_owl.jpg', img: 'assets/img/draw/draw_owl.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_scoobydoo.jpg', img: 'assets/img/draw/draw_scoobydoo.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_skull.jpg', img: 'assets/img/draw/draw_skull.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_stitch.jpg', img: 'assets/img/draw/draw_stitch.jpg', alt: 'draw', width: 15, loaded: false },
        { url: 'assets/img/draw/draw_super_mario.jpg', img: 'assets/img/draw/draw_super_mario.jpg', alt: 'draw', width: 15, loaded: false },
      ]
    }
  ];

  // Slides du carousel : titre lisible dérivé du nom de fichier (draw_red_panda.jpg -> « red panda »).
  readonly images = this.archGallery[0].images.map((image) => ({
    ...image,
    alt: image.img.split('/').pop()?.replace('draw_', '').replace('.jpg', '').replaceAll('_', ' ') ?? image.alt,
  }));

  openModal(image: { img: string; alt: string }) {
    this.selectedImage = image;
    this.isModalOpen.set(true);
  }
}
