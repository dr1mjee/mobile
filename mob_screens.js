/* ===== Новогодние итоги (22 дек 2026) =====
   Личное (имя, письмо, числа, планы) — только в базе: students.recap (видит ученик) и students.recapTest (черновики у ученика «Тест»).
   Нет поля — нет карточки, поэтому у других преподавателей и их учеников ничего не появляется. */
const RCP_FROM = "2026-12-30", RCP_TO = "2027-01-10";
const RCP_HZ = {"山":{"s":["M 536 209 Q 546 407 552 587 Q 556 633 562 664 Q 569 691 574 710 Q 578 723 554 740 Q 512 762 484 767 Q 465 771 456 760 Q 447 751 457 734 Q 488 688 489 655 Q 499 444 488 200 C 487 170 534 179 536 209 Z","M 796 244 Q 657 232 536 209 L 488 200 Q 379 182 284 155 Q 256 148 263 180 Q 267 253 272 329 Q 275 357 263 373 Q 220 416 190 409 Q 178 403 188 382 Q 224 309 215 236 Q 211 166 182 133 Q 161 112 170 96 Q 183 78 203 66 Q 219 57 230 67 Q 243 83 283 99 Q 440 151 606 182 Q 757 210 789 197 C 819 193 826 247 796 244 Z","M 789 197 Q 783 166 774 145 Q 756 118 785 55 Q 795 36 809 49 Q 837 73 846 173 Q 868 386 890 427 Q 900 443 889 460 Q 867 479 831 501 Q 816 510 802 503 Q 793 499 796 484 Q 823 435 796 244 L 789 197 Z"],"m":["M472 748L525 700L514 235L493 208","M196 398L217 379L239 340L243 263L233 126L282 127L380 155L575 197L710 218L772 221L788 237","M810 490L826 477L849 433L798 57"]},"天":{"s":["M 499 681 Q 581 697 671 713 Q 726 725 734 732 Q 744 741 739 750 Q 732 763 699 773 Q 666 780 562 747 Q 439 719 336 709 Q 294 703 324 684 Q 369 659 430 668 L 499 681 Z","M 509 439 Q 615 454 771 455 Q 843 455 848 465 Q 854 478 836 493 Q 781 532 739 524 Q 652 505 506 478 L 447 470 Q 323 452 181 432 Q 159 429 175 411 Q 208 381 250 391 Q 340 416 442 430 L 509 439 Z","M 506 478 Q 512 583 534 637 Q 540 650 530 658 Q 518 670 499 681 C 474 698 413 693 430 668 Q 455 637 455 606 Q 454 531 447 470 L 442 430 Q 412 253 320 176 Q 232 113 145 75 Q 130 71 127 66 Q 121 60 138 57 Q 214 51 362 143 Q 390 167 413 194 Q 470 267 494 405 L 506 478 Z","M 494 405 Q 629 144 722 51 Q 740 33 762 31 Q 847 30 920 27 Q 951 26 952 33 Q 953 42 920 59 Q 752 134 710 180 Q 601 294 515 430 Q 511 434 509 439 C 493 464 473 446 494 405 Z"],"m":["M326 698L350 691L403 691L654 741L700 747L727 744","M179 421L204 414L238 414L519 462L749 490L800 484L839 472","M438 664L485 643L491 633L466 401L450 336L424 268L394 216L340 158L212 87L134 63","M505 431L510 408L533 366L596 270L714 122L771 78L947 35"]},"懂":{"s":["M 130 546 Q 118 482 96 421 Q 83 387 107 358 Q 117 342 135 359 Q 177 410 165 498 Q 164 529 152 551 Q 145 558 140 558 Q 133 555 130 546 Z","M 292 584 Q 322 569 367 537 Q 379 530 391 532 Q 398 533 401 544 Q 402 556 393 578 Q 386 594 356 603 Q 329 609 294 612 C 264 615 265 598 292 584 Z","M 294 612 Q 298 670 311 712 Q 320 727 317 741 Q 310 751 254 785 Q 230 801 209 786 Q 205 782 210 766 Q 243 718 243 652 Q 243 219 227 132 Q 223 110 216 85 Q 204 43 231 -18 Q 238 -36 246 -39 Q 252 -46 260 -37 Q 267 -33 278 -12 Q 288 13 287 45 Q 286 94 292 553 Q 292 569 292 584 L 294 612 Z","M 725 710 Q 782 719 859 716 Q 872 715 876 723 Q 880 732 869 744 Q 824 777 747 754 Q 744 754 744 753 L 691 742 Q 633 733 569 721 L 527 714 Q 469 707 407 698 Q 383 694 400 682 Q 437 661 512 680 Q 522 683 534 684 L 571 691 Q 602 700 683 706 L 725 710 Z","M 569 721 Q 568 749 566 773 Q 567 791 550 795 Q 514 813 496 806 Q 480 799 493 782 Q 518 751 527 714 L 534 684 Q 543 639 556 622 Q 568 612 572 623 Q 575 638 571 691 L 569 721 Z","M 686 649 Q 708 674 725 710 C 738 737 731 726 744 753 Q 744 754 745 754 Q 751 770 764 790 Q 777 803 767 813 Q 757 828 725 843 Q 710 852 695 844 Q 685 838 693 828 Q 700 812 691 742 L 683 706 Q 673 654 676 649 C 677 638 677 638 686 649 Z","M 626 564 Q 692 582 736 585 Q 749 584 754 589 Q 758 598 750 608 Q 714 644 686 649 C 677 651 677 651 676 649 Q 672 646 672 640 Q 666 607 490 557 Q 484 551 489 548 Q 496 545 577 556 L 626 564 Z","M 649 489 Q 754 504 902 504 Q 920 505 924 513 Q 928 523 913 535 Q 859 571 813 556 Q 749 543 652 522 L 596 512 Q 487 496 362 476 Q 344 475 358 459 Q 371 447 387 443 Q 406 439 420 443 Q 502 468 595 481 Q 596 482 599 481 L 649 489 Z","M 477 395 Q 467 399 437 404 Q 425 405 423 401 Q 417 395 426 380 Q 453 331 473 247 Q 477 222 492 206 Q 510 187 514 201 Q 515 207 516 213 L 516 235 Q 515 245 513 256 Q 495 338 491 367 C 487 392 487 392 477 395 Z","M 719 240 Q 734 215 749 206 Q 758 199 773 217 Q 786 235 817 334 Q 827 362 848 384 Q 861 394 851 407 Q 838 423 800 448 Q 787 457 715 441 Q 684 438 647 428 L 600 419 Q 584 418 566 413 Q 518 403 477 395 C 448 389 462 359 491 367 Q 534 380 600 393 L 647 402 Q 681 409 721 415 Q 754 421 765 409 Q 774 397 771 386 Q 747 281 732 266 C 718 242 718 242 719 240 Z","M 646 313 Q 676 319 704 322 Q 725 326 717 337 Q 707 350 685 354 Q 670 357 647 351 L 601 338 Q 565 328 534 319 Q 519 316 538 303 Q 541 302 601 305 L 646 313 Z","M 644 229 Q 683 236 719 240 C 749 243 759 253 732 266 Q 705 282 645 260 L 600 251 Q 555 244 516 235 C 487 228 486 214 516 213 Q 525 212 539 214 Q 570 220 600 223 L 644 229 Z","M 643 42 Q 643 79 643 114 L 643 155 Q 643 194 644 229 L 645 260 Q 645 287 646 313 L 647 351 Q 647 378 647 402 L 647 428 Q 648 458 649 489 L 652 522 Q 656 538 648 547 Q 636 557 626 564 C 602 582 563 583 577 556 Q 593 526 596 512 L 599 481 Q 599 477 600 419 L 600 393 Q 601 371 601 338 L 601 305 Q 600 280 600 251 L 600 223 Q 599 189 599 146 L 599 107 Q 599 76 599 37 C 599 7 643 12 643 42 Z","M 643 114 Q 754 133 758 136 Q 765 142 762 150 Q 756 160 732 168 Q 713 174 643 155 L 599 146 Q 550 137 493 135 Q 462 132 483 116 Q 513 98 587 106 Q 591 107 599 107 L 643 114 Z","M 599 37 Q 494 27 376 13 Q 357 12 371 -5 Q 384 -18 401 -25 Q 422 -29 437 -26 Q 569 7 866 7 Q 882 7 898 6 Q 917 6 922 14 Q 928 24 912 39 Q 858 78 826 70 Q 756 57 643 42 L 599 37 Z"],"m":["M141 547L143 486L121 389L121 366","M302 604L309 594L365 571L385 547","M221 779L250 756L273 726L266 588L264 257L249 54L251 -25","M402 691L441 686L483 690L778 739L843 737L865 728","M500 793L537 769L564 626","M699 835L712 829L731 800L710 725L681 652","M755 598.25L498 554","M360 468L405 462L576 495L836 532L881 528L914 518","M432 394L459 373L465 359L504 207","M485 390L504 385L729 430L766 432L787 424L809 396L753 242L756 223","M535 311L658 335L708 332","M521 219L538 228L649 244L724 262","M585 548L619 534L624 519L622 64L606 45","M486 127L526 120L575 122L709 148L753 145","M374 4L421 -5L534 11L840 39L911 20"]},"友":{"s":["M 485 583 Q 585 604 691 625 Q 767 643 778 653 Q 788 662 783 671 Q 776 684 744 692 Q 713 699 679 686 Q 592 656 500 632 L 433 618 Q 357 605 271 596 Q 231 589 260 571 Q 302 546 388 564 Q 401 567 417 569 L 485 583 Z","M 419 422 Q 458 500 485 583 L 500 632 Q 521 707 553 759 Q 563 769 554 781 Q 538 805 502 830 Q 481 846 461 844 Q 436 841 450 817 Q 474 777 466 743 Q 450 676 433 618 L 417 569 Q 318 290 132 130 Q 113 115 92 98 Q 77 91 74 87 Q 70 80 87 78 Q 97 77 144 103 Q 178 119 236 169 Q 317 239 404 392 L 419 422 Z","M 594 174 Q 642 252 684 373 Q 697 404 718 425 Q 739 443 724 458 Q 709 471 675 482 Q 651 488 570 456 Q 452 428 419 422 C 390 416 374 396 404 392 Q 441 382 488 397 Q 582 428 600 428 Q 625 425 620 397 Q 602 313 552 212 L 529 178 Q 447 76 288 25 Q 273 19 286 11 Q 293 4 344 8 Q 464 23 565 134 L 594 174 Z","M 565 134 Q 694 -14 741 -16 Q 832 -19 906 -10 Q 943 -6 941 5 Q 941 8 757 69 Q 693 96 594 174 L 552 212 Q 516 248 480 288 Q 443 328 409 328 Q 391 329 387 324 Q 386 318 401 307 Q 446 279 529 178 L 565 134 Z"],"m":["M262 585L302 578L358 582L560 623L724 665L771 665","M459 829L491 801L506 777L508 760L434 527L375 397L294 269L234 198L169 138L111 96L81 84","M411 395L431 406L494 417L587 446L628 448L663 434L645 359L610 268L574 194L539 146L489 100L428 58L332 21L293 17","M392 322L422 311L452 289L610 124L728 35L797 18L938 2"]},"快":{"s":["M 143 510 Q 130 449 107 392 Q 95 355 118 323 Q 130 307 148 323 Q 193 377 181 456 Q 180 490 168 515 Q 161 522 155 522 Q 146 519 143 510 Z","M 312 518 Q 319 511 333 502 Q 357 483 382 461 Q 395 451 408 452 Q 418 453 421 464 Q 425 477 415 503 Q 409 519 383 530 Q 323 546 313 543 C 288 540 290 538 312 518 Z","M 313 543 Q 313 646 334 716 Q 349 741 323 759 Q 307 771 278 789 Q 254 807 233 791 Q 229 787 234 770 Q 265 722 266 674 Q 267 604 268 523 Q 264 384 259 231 Q 255 155 234 85 Q 222 45 248 -18 Q 254 -36 262 -39 Q 268 -46 276 -37 Q 303 -21 304 45 Q 303 93 312 518 L 313 543 Z","M 749 404 Q 773 506 815 544 Q 833 565 816 584 Q 734 641 679 613 Q 640 598 606 587 L 556 575 Q 501 563 443 555 Q 424 554 427 543 Q 430 533 450 528 Q 478 516 515 529 Q 534 533 555 537 L 603 547 Q 697 574 712 562 Q 724 550 721 526 Q 709 453 693 394 C 685 365 742 375 749 404 Z","M 543 372 Q 459 362 368 349 Q 347 348 363 331 Q 376 318 394 313 Q 413 307 430 312 Q 481 327 539 334 L 589 343 Q 643 361 919 361 Q 938 361 943 370 Q 949 380 932 394 Q 875 436 803 415 Q 778 411 749 404 L 693 394 Q 630 388 592 379 L 543 372 Z","M 555 537 Q 552 455 543 372 L 539 334 Q 518 181 434 103 Q 394 70 334 35 Q 321 28 321 23 Q 322 19 334 19 Q 350 15 389 29 Q 524 72 566 218 Q 576 251 582 290 L 588 336 Q 588 340 589 343 L 592 379 Q 598 466 603 547 L 606 587 Q 609 648 634 729 Q 641 744 631 755 Q 607 774 567 787 Q 542 794 532 787 Q 522 780 530 767 Q 552 728 555 679 Q 556 627 556 575 L 555 537 Z","M 582 290 Q 759 2 812 0 Q 882 4 942 9 Q 967 10 968 17 Q 969 24 941 39 Q 791 105 732 167 Q 648 257 588 336 C 570 360 566 316 582 290 Z"],"m":["M157 510L153 429L133 333","M316 537L329 525L378 502L407 466","M245 784L297 729L283 212L267 62L267 -26","M438 544L503 544L611 566L695 592L734 587L765 558L728 427L699 399","M365 340L413 332L625 369L843 392L889 388L931 376","M539 776L566 758L590 728L568 375L547 245L521 174L473 105L405 55L328 23","M589 328L605 284L663 205L716 139L790 67L818 47L962 18"]},"早":{"s":["M 341 752 Q 319 764 295 768 Q 288 769 283 764 Q 276 757 286 747 Q 328 690 345 560 Q 354 490 395 471 Q 411 468 412 493 L 410 518 Q 406 540 389 602 L 384 628 Q 384 631 384 632 Q 375 678 371 716 C 369 738 368 739 341 752 Z","M 610 518 Q 611 514 613 509 Q 619 491 632 493 Q 647 494 655 510 Q 670 531 696 628 Q 714 683 753 715 Q 774 733 756 749 Q 737 768 684 796 Q 671 805 595 791 Q 571 791 438 767 Q 380 757 341 752 C 311 748 343 706 371 716 Q 404 734 608 754 Q 636 755 647 750 Q 659 743 652 707 Q 627 580 616 548 C 608 522 608 522 610 518 Z","M 389 602 Q 393 602 401 603 Q 501 622 575 633 Q 597 637 589 649 Q 579 662 555 667 Q 537 670 384 628 C 355 620 359 600 389 602 Z","M 510 505 Q 562 514 610 518 C 640 521 645 539 616 548 Q 612 549 607 551 Q 591 554 410 518 C 381 512 382 493 412 493 Q 416 493 424 493 Q 439 496 455 497 L 510 505 Z","M 538 341 Q 728 365 910 345 Q 934 342 939 351 Q 948 364 935 376 Q 907 404 863 424 Q 848 430 823 422 Q 750 407 674 397 Q 595 390 539 383 L 479 377 Q 352 367 288 359 Q 215 349 106 348 Q 93 349 91 337 Q 90 325 109 310 Q 125 297 156 285 Q 166 281 185 289 Q 203 295 280 307 Q 370 326 479 337 L 538 341 Z","M 482 6 Q 486 -19 494 -29 Q 500 -36 507 -34 Q 534 -13 536 153 Q 535 196 538 341 L 539 383 Q 539 416 549 461 Q 552 480 538 489 Q 522 499 510 505 C 484 519 441 524 455 497 Q 456 496 458 491 Q 477 458 478 393 Q 478 386 479 377 L 479 337 Q 479 31 482 6 Z"],"m":["M291 757L327 730L342 704L373 555L397 487","M347 747L380 739L478 759L610 775L662 773L677 764L702 731L676 668L631 511","M394 610L403 620L490 639L558 649L579 643","M418 500L427 509L588 532L609 542","M103 336L167 317L412 351L839 388L868 384L926 361","M462 497L505 467L509 457L503 -26"]},"春":{"s":["M 508 681 Q 569 694 634 703 Q 686 713 694 721 Q 703 728 699 736 Q 692 748 664 756 Q 636 763 606 752 Q 563 739 518 727 L 454 714 Q 394 704 326 699 Q 290 695 315 678 Q 351 654 422 667 Q 434 670 449 670 L 508 681 Z","M 480 562 Q 666 596 674 602 Q 681 609 678 617 Q 672 627 646 636 Q 618 643 591 633 Q 540 618 489 605 L 434 594 Q 373 585 310 581 Q 276 577 299 561 Q 329 542 410 551 Q 414 552 422 552 L 480 562 Z","M 435 442 Q 457 446 484 449 Q 521 453 560 457 L 595 461 Q 715 479 851 471 Q 873 470 878 477 Q 885 490 873 500 Q 810 552 759 536 Q 690 518 463 483 Q 457 483 453 481 L 393 473 Q 326 466 286 457 Q 220 444 121 440 Q 109 440 108 429 Q 108 419 125 405 Q 167 378 198 390 Q 253 408 371 430 L 435 442 Z","M 344 303 Q 371 333 430 432 Q 431 436 435 442 L 453 481 Q 469 521 480 562 L 489 605 Q 496 644 508 681 L 518 727 Q 525 755 540 781 Q 550 800 533 811 Q 484 853 453 844 Q 437 840 444 822 Q 459 786 454 714 L 449 670 Q 445 634 434 594 L 422 552 Q 404 495 393 473 L 371 430 Q 284 277 143 202 Q 127 190 108 178 Q 93 168 107 165 Q 156 162 266 235 Q 309 271 330 289 L 344 303 Z","M 560 457 Q 651 351 750 254 Q 775 229 816 228 Q 891 225 969 241 Q 988 244 990 249 Q 993 256 976 262 Q 786 331 772 338 Q 762 345 752 350 Q 691 384 595 461 C 572 480 540 480 560 457 Z","M 372 291 Q 359 298 344 303 C 319 312 319 312 330 289 Q 330 288 333 284 Q 364 205 340 65 Q 316 44 349 -18 Q 350 -21 354 -25 Q 364 -37 373 -24 Q 380 -14 386 5 L 392 42 Q 393 61 394 130 L 395 161 Q 395 236 399 260 C 401 277 399 278 372 291 Z","M 555 18 Q 583 -18 604 -52 Q 614 -70 624 -69 Q 640 -68 656 -34 Q 674 3 671 51 Q 664 112 656 225 Q 655 256 671 278 Q 680 291 671 301 Q 652 320 600 344 Q 582 353 567 343 Q 501 313 372 291 C 342 286 369 256 399 260 Q 415 261 439 268 Q 574 298 587 289 Q 599 271 600 64 Q 599 58 599 53 Q 595 38 581 40 C 554 26 550 24 555 18 Z","M 394 130 Q 395 130 399 130 Q 477 140 533 146 Q 558 150 549 164 Q 539 180 511 184 Q 481 190 395 161 C 367 151 364 130 394 130 Z","M 386 5 Q 393 5 402 6 Q 451 15 555 18 C 585 19 600 19 581 40 Q 574 49 556 61 Q 538 71 506 64 Q 443 51 392 42 C 362 37 356 4 386 5 Z"],"m":["M317 690L326 685L392 683L632 731L687 732","M302 572L343 565L397 568L491 582L625 615L668 612","M119 429L143 418L195 417L368 451L773 506L809 504L868 485","M455 830L481 809L495 787L494 777L460 589L432 497L410 448L340 337L284 278L246 244L195 211L112 171","M566 452L593 444L725 326L796 278L867 263L984 251","M337 290L357 277L371 250L374 171L360 32L363 -20","M382 291L393 282L414 280L585 319L611 307L623 293L629 284L626 225L635 65L635 42L621 6L624 -54","M397 138L412 150L477 162L515 164L538 158","M390 11L408 26L517 42L574 39"]},"心":{"s":["M 171 459 Q 147 381 112 311 Q 91 269 117 230 Q 129 209 152 227 Q 177 249 190 289 Q 211 344 208 392 Q 211 432 199 462 Q 192 472 185 472 Q 175 469 171 459 Z","M 863 228 Q 859 243 834 262 Q 797 290 698 391 Q 691 398 685 398 Q 682 397 684 389 Q 708 338 732 281 Q 742 257 728 241 Q 689 208 550 226 Q 441 244 397 323 Q 370 377 355 435 Q 348 463 324 476 Q 306 486 299 478 Q 295 474 302 454 Q 312 429 335 363 Q 372 224 476 178 Q 495 171 521 163 Q 710 115 851 212 Q 866 221 863 228 Z","M 441 617 Q 475 578 511 531 Q 524 515 541 513 Q 553 512 561 525 Q 568 541 564 574 Q 560 619 444 670 Q 428 677 420 675 Q 414 672 414 658 Q 415 645 441 617 Z","M 760 585 Q 814 536 877 465 Q 896 441 914 437 Q 924 436 933 447 Q 948 463 932 514 Q 922 563 840 592 Q 789 613 761 621 Q 751 627 748 612 Q 747 596 760 585 Z"],"m":["M185 462L176 372L133 236","M306 473L333 435L369 327L400 274L429 244L471 215L538 193L634 183L693 187L748 205L784 234L773 267L691 393","M425 667L520 581L542 534","M761 607L838 558L886 518L915 457"]}};
const RCP_POOL = ["你好 没关系 早上 有名 姐姐 听写 容易 睡懒觉 好吃 毛病 继续 口语 参加 亲戚 报告 节目 母亲 搬家 人们 服务员 篮球 进去 钉子 延伸 不要 转眼 美术 周到 启发 似乎 新闻 能力 推销员 外语 从前 结论 商场 适应 母语 代表 相当 大胆", "你好 留学生 认识 杂志 对不起 那儿 不用 文学 卫生间 上课 讲座 下午 后边 听说 分钟 号码 小姐 爸爸 孩子 不太 比较 游泳 听写 自己 咱们 中心 毛衣 昨天 准备 比如 好好儿 出去 跳舞 客气 路上 好吃 面食 速冻 有意思 点钟 无聊 医生", "上午 不客气 今天 出租车 医生 后面 天气 学习 小姐 我们 明天 杯子 没关系 爸爸 电视 老师 说话 饭馆 为什么 眼睛 跑步 知道 报纸 房间 颜色 快乐 开始 准备 意思 羊肉 打篮球 经常 机场 告诉 第一 上班 鸡蛋 唱歌 可能 弟弟 路口 玩儿", "你好 谢谢 什么 介绍 高兴 词典 音乐 图书馆 学校 这儿 宿舍 右边 专业 研究生 东边 欢迎 教室 大学 大部分 五十 开始 你们 先生 外国 学习 男朋友 本子 东西 好看 哪些 家里 妈妈 弟弟 奶奶 小学生 学院 有名 今天 后天 星期 去年 新年", "你好 谢谢 名字 认识 词典 朋友 对不起 没关系 宿舍 不用谢 关系 东边 玩儿 旁边 上课 五十 现在 下午 钥匙 今天 电影 周末 校园 电话 啤酒 小姐 爷爷 哥哥 孩子 你们 再见 国外 男朋友 书包 好看 家人 小学 中学生 男生 前天 星期日 新年", "你好 不客气 同学 高兴 就是 请问 学校 教学 左边 专业 现代 时候 教室 早上 我们 开始 上午 没问题 今天 电影 周末 校园 电话 啤酒 这些 奶奶 姐姐 弟弟 他们 外国 外语 网友 东西 哪些 没有 中学 非常 后天 星期天 明年 放假 中午", "你好 什么 同屋 请问 这儿 右边 现代 卫生间 大部分 开始 可是 时间 不过 多少 一共 爸爸 弟弟 晴天 零下 星期三 对面 咱们 中心 好看 别的 蛋糕 主意 国家 网友 毛毛 小学生 女生 今年 小时 吃饭 工作 读书 网上 好听 那里 中间 鸡蛋", "你们 杯子 前天 上学 休息 别的 车上 回到 介绍 最近 常用 重点 计算机 路边 出发 院子 所以 青年 坏处 认为 分开 计划 老是 家长 科学 要是 停止 不安 衬衫 图画 老板 压力 过程 接待 读者 小桥 据说 状态 上升 生存 形式 保护"];
const RCP_LOGO = '<path d="M0,681 L233,680 L572,57 L642,200 L380,681 L613,681 L690,539 L761,681 L993,681 L1363,0 L1131,0 L791,624 L721,481 L982,0 L750,0 L673,142 L602,0 L370,0Z"/>';
const RCPlogo = (c) => '<svg class="' + c + '" viewBox="0 0 1363 681" fill="currentColor" aria-hidden="true">' + RCP_LOGO + "</svg>";
function RCPparse(x) { try { return x ? (typeof x === "string" ? JSON.parse(x) : x) : null; } catch (e) { return null; } }
function RCPesc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
/* d: n имя · y весь год? · l уроки · a посчитаны по эту дату · w слова · p набор слов · h [знак, пиньинь, перевод, подпись] · t письмо · q планы · s подпись */
function RCPsections(d, extra) {
  const e = RCPesc, zh = (x) => e(x).replace(/([，。！？、“”：]+)/g, "<u>$1</u>"), L = d.l ? d.l + (extra || 0) : 0, out = [];
  const add = (k, bg, ink, dur, html, wait) => out.push({ k, bg, ink, dur, html, wait: !!wait });
  const V = ["#EAE5FD", "#43358A"];
  add("intro", V[0], V[1], 3.6, '<div class="big"><span data-in=".35">' + e(d.n) + ',</span><span data-in=".6">' + (d.y ? "это был год" : "вот ваши") + '</span><span data-in=".85">' + (d.y ? "китайского" : "итоги года") + "</span></div>");
  if (L) add("lessons", "#DDF3E7", "#1E5A3D", 5, '<div class="cap" data-in=".3">За год мы провели</div><div class="num" data-n="' + L + '" data-in=".4">0</div><div class="cap" data-in=".6">' + e(String(MX.plural(L, "урок", "урока", "уроков")).replace(/^\d+\s/, "")) + '</div><div class="dots' + (L < 60 ? " few" : "") + '">' + "<i></i>".repeat(L) + "</div>");
  if (d.w) add("words", "#DFEEFC", "#1F4E78", 5.4, '<div class="rain">' + (RCP_POOL[d.p] || RCP_POOL[0]).split(" ").map((x) => "<b>" + e(x) + "</b>").join("") + '</div><div class="plate"><div class="cap">Знакомые слова</div><div class="num" data-n="' + d.w + '">0</div></div>');
  add("hz", "#FCE8D3", "#7A4716", 6, '<div class="cap" data-in=".25">Иероглиф года</div><svg class="hz" viewBox="0 0 1024 1024"></svg><div class="py" data-in="2.6">' + e(d.h[1]) + '</div><div class="cap" data-in="2.8">' + e(d.h[2]) + '</div><div class="sm" data-in="3.2">' + e(d.h[3]) + "</div>");
  add("letter", "#FCE4EC", "#8F4251", 9, '<div class="paper" data-in=".25"><h2>' + e(d.n) + "!</h2>" + d.t.map((p, i) => '<p data-in="' + (.7 + i * .8) + '">' + p.split("|").map((w) => "<em>" + zh(w) + "</em>").join("\u200b") + "</p>").join("") + '<h3 data-in="' + (.9 + d.t.length * .8) + '">' + e(d.s || "") + "</h3></div>", 1);
  add("plans", "#FFF1C2", "#7A5A00", 6, '<div class="h1" data-in=".25">Планы на 2027</div>' + d.q.map((x, i) => '<button type="button" class="pl" data-i="' + i + '" data-in="' + (.5 + i * .25) + '"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l5 5 9-11"/></svg></i>' + e(x) + "</button>").join("") + '<div class="sm c" data-in="1.8">Отмечайте, когда получится</div>', 1);
  add("end", V[0], V[1], 5, '<div data-in=".4">' + RCPlogo("fin") + '</div><div class="big c"><span data-in=".8">С Новым годом,</span><span data-in="1.05">' + e(d.n) + '!</span></div><div class="cap c" data-in="1.6">До встречи в 2027</div>', 1);
  return out;
}
function RCPshow({ d, extra, store, onClose }) {
  const ref = H.useRef(null), close = H.useRef(onClose); close.current = onClose;
  H.useEffect(() => {
    const root = ref.current, SEC = RCPsections(d, extra), stage = root.querySelector(".rcp-st");
    stage.innerHTML = SEC.map((s) => '<section style="background:' + s.bg + ";color:" + s.ink + '">' + '<span class="bar"></span>'.repeat(9) + '<div class="in">' + s.html + "</div></section>").join("") +
      '<div class="top"><div class="seg">' + "<i><b></b></i>".repeat(SEC.length) + '</div><div class="tr">' + RCPlogo("lg") + '<button type="button" class="x" aria-label="Закрыть"><svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17"/></svg></button></div></div>';
    const $ = (q, r) => [...(r || stage).querySelectorAll(q)], S = $("section"), top = stage.querySelector(".top"), bars = $(".seg b");
    let K = 1, W = 390, HH = 844;
    const fit = () => {
      const w = root.clientWidth || 390, h = root.clientHeight || 844; K = Math.min(w / 390, h / 720); W = w / K; HH = h / K;
      stage.style.width = W + "px"; stage.style.height = HH + "px"; stage.style.transform = "scale(" + K + ")";
      const p = stage.querySelector(".paper"), sec = p.closest("section"), was = sec.style.display, q = $("p", p); sec.style.display = "flex";
      let f = 30; const set = () => q.forEach((x) => { x.style.fontSize = f + "px"; }); set(); while (p.offsetHeight > HH - 190 && f > 17) { f -= .5; set(); }
      sec.style.display = was;
    };
    const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), eo = (x) => 1 - Math.pow(1 - cl(x), 3), io = (x) => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    /* иероглиф пишется по чертам */
    const hz = stage.querySelector(".hz"), HZ = RCP_HZ[d.h[0]];
    hz.innerHTML = '<g transform="translate(0,900) scale(1,-1)">' + HZ.s.map((p, i) => '<path d="' + p + '" fill="currentColor" opacity=".12"/><clipPath id="rcpc' + i + '"><path d="' + p + '"/></clipPath><path class="md" clip-path="url(#rcpc' + i + ')" d="' + HZ.m[i] + '" fill="none" stroke="currentColor" stroke-width="190" stroke-linecap="round" stroke-linejoin="round"/>').join("") + "</g>";
    const md = $(".md", hz), SS = Math.min(.6, 2.3 / md.length); md.forEach((m) => { m.L = m.getTotalLength() + 200; m.style.strokeDasharray = m.L + " " + m.L; });
    /* планы: галочки хранятся на телефоне ученика */
    let done = []; try { done = JSON.parse(localStorage.getItem(store) || "[]"); } catch (e) {}
    const pls = $(".pl"), paint = () => pls.forEach((b, i) => { b.classList.toggle("on", done.includes(i)); b.setAttribute("aria-pressed", done.includes(i)); }); paint();
    const parts = S.map((s) => ({ ins: $("[data-in]", s).map((e) => [e, +e.dataset.in]), nums: $("[data-n]", s).map((e) => [e, +e.dataset.n]), bars: $(".bar", s), dots: $(".dots i", s), rain: $(".rain b", s), plate: s.querySelector(".plate") }));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, prev = -1, clock = 0, start = 0, left = 0, prevL = 0, paused = false, last = 0, raf = 0, drift = 0, dead = false;
    const paintSec = (i, l, out) => {
      const s = S[i], P = parts[i], k = SEC[i].k; if (calm) l = Math.max(l, 20);
      P.bars.forEach((b, j) => { b.style.transform = "translate3d(" + (j * 230 - 720 + (calm ? 0 : drift % 230)) + "px,0,0) skewX(-30deg)"; });
      P.ins.forEach(([e, a]) => { const q = eo((l - a) / .9); e.style.opacity = q * out; e.style.transform = "translate3d(0," + (1 - q) * 22 + "px,0)"; });
      P.nums.forEach(([e, v]) => { const x = String(Math.round(v * eo((l - .4) / 2.2))); if (e.textContent !== x) e.textContent = x; });
      if (P.dots.length && (l < 4 || out < 1 || !P.set)) { P.dots.forEach((e, j) => { const q = eo((l - .6 - j * .0105) / .45); e.style.transform = "scale(" + q + ")"; e.style.opacity = q * out; }); P.set = l >= 4 && out === 1; }
      if (k === "words") {
        const N = Math.ceil(P.rain.length / 3) * 76, cw = (W - 36) / 3;
        P.rain.forEach((b, j) => { const c = j % 3, r = Math.floor(j / 3), v = calm ? 0 : [30, 38, 34][c], y = (((r * 76 + c * 25 - l * v) % N) + N) % N - 90; b.style.left = 18 + c * cw + "px"; b.style.width = cw + "px"; b.style.transform = "translate3d(0," + y + "px,0)"; b.style.opacity = .42 * eo((l - .2) / .9) * out; });
        const q = eo((l - .35) / .8); P.plate.style.transform = "scale(" + (.94 + .06 * q) + ")"; P.plate.style.opacity = q * out;
      }
      if (k === "hz") { hz.style.opacity = eo((l - .1) / .6) * out; md.forEach((m, j) => { m.style.strokeDashoffset = m.L * (1 - io((l - .6 - j * SS) / SS)); m.style.opacity = l > .6 + j * SS ? 1 : 0; }); }
    };
    const draw = () => {
      const l = clock - start, f = clock - left;
      S.forEach((s, i) => {
        const on = i === cur || (i === prev && f < .7); if ((s.style.display === "flex") !== on) s.style.display = on ? "flex" : "none"; if (!on) return;
        s.style.zIndex = i === cur ? 2 : 1; s.style.opacity = i === cur ? (prev < 0 ? 1 : io(f / .6)) : 1;
        if (i === cur) paintSec(i, l, 1); else paintSec(i, prevL, 1 - io(f / .3));
      });
      top.style.color = SEC[f < .3 && prev >= 0 ? prev : cur].ink;
      bars.forEach((b, i) => { b.style.transform = "scaleX(" + (i < cur ? 1 : i > cur ? 0 : cl(l / SEC[cur].dur)) + ")"; });
    };
    const quit = () => { if (dead) return; dead = true; root.classList.add("off"); setTimeout(() => close.current(), 260); };
    const go = (k) => {
      if (k >= SEC.length) return quit(); if (k < 0) k = 0;
      if (k === cur) { start = clock; prev = -1; parts[k].set = false; return; }
      prevL = clock - start; prev = cur; cur = k; left = clock; start = clock; parts[k].set = false; parts[prev].set = false;
    };
    const tick = (now) => {
      if (dead) return; raf = requestAnimationFrame(tick); const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; drift += dt * 9; if (!paused) clock += dt;
      if (!paused && !SEC[cur].wait && clock - start >= SEC[cur].dur) go(cur + 1);
      draw();
    };
    let down = null;
    const pd = (e) => { if (e.target.closest(".x,.pl")) return; down = { t: performance.now(), x: e.clientX, y: e.clientY }; paused = true; };
    const pu = (e) => { if (!down) return; const g = down; down = null; paused = false; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (dy > 90 && dy > Math.abs(dx)) return quit(); if (Math.abs(dx) > 50) return go(cur + (dx < 0 ? 1 : -1)); if (performance.now() - g.t < 320) go(cur + (e.clientX - root.getBoundingClientRect().left < root.clientWidth * .3 ? -1 : 1)); };
    const pc = () => { down = null; paused = false; };
    const ck = (e) => { if (e.target.closest(".x")) return quit(); const p = e.target.closest(".pl"); if (!p) return; const i = +p.dataset.i; done = done.includes(i) ? done.filter((x) => x !== i) : done.concat(i); try { localStorage.setItem(store, JSON.stringify(done)); } catch (er) {} paint(); };
    const ky = (e) => { if (e.key === "Escape") quit(); else if (e.key === "ArrowRight") go(cur + 1); else if (e.key === "ArrowLeft") go(cur - 1); };
    root.addEventListener("pointerdown", pd); root.addEventListener("pointerup", pu); root.addEventListener("pointercancel", pc); root.addEventListener("click", ck); window.addEventListener("keydown", ky); window.addEventListener("resize", fit);
    const over = document.body.style.overflow; document.body.style.overflow = "hidden";
    let begun = false; const begin = () => { if (begun || dead) return; begun = true; fit(); root.classList.add("on"); raf = requestAnimationFrame(tick); };
    Promise.resolve(document.fonts && document.fonts.load('30px "ZhongYi KaiTi"', d.h[0] + d.t.join(""))).then(begin, begin); setTimeout(begin, 1500);
    if (window.__rcpTest) window.__rcpTest({ go, at: (k, l) => { paused = true; prev = -1; cur = k; clock = 1000; start = 1000 - l; parts[k].set = false; draw(); }, n: SEC.length });
    return () => { dead = true; cancelAnimationFrame(raf); document.body.style.overflow = over; window.removeEventListener("keydown", ky); window.removeEventListener("resize", fit); };
  }, []);
  return Dc.createPortal(H.createElement("div", { ref, className: "rcp", role: "dialog", "aria-label": "Итоги года" }, H.createElement("div", { className: "rcp-st" })), document.body);
}
function RCPcard({ d, extra, store, label }) {
  const [on, setOn] = H.useState(false);
  return H.createElement(H.Fragment, null,
    H.createElement("button", { className: "rcp-card", onClick: () => setOn(true) }, H.createElement("small", null, label || "Новый год"), H.createElement("strong", null, "Ваши итоги", H.createElement("br"), "2026"), H.createElement("span", { dangerouslySetInnerHTML: { __html: RCPlogo("lg") } })),
    on ? H.createElement(RCPshow, { d, extra, store, onClose: () => setOn(false) }) : null);
}
/* главная ученика */
function RCPhome({ n }) {
  const t = yt(), d = RCPparse(n.child && n.child.recap), dr = RCPparse(n.child && n.child.recapTest);
  /* ученик «Тест» видит первый черновик сразу, без дат */
  if (dr && dr.list && dr.list[0]) return H.createElement(RCPcard, { d: dr.list[0], extra: 0, store: "rcp:test" });
  if (!d || !d.t || !RCP_HZ[d.h[0]] || t < RCP_FROM || t > RCP_TO) return null;
  /* уроки после даты подсчёта добавляются сами */
  let extra = 0; try { if (d.l && d.a) extra = sa(n.range(st(d.a, 1), t < "2026-12-31" ? t : "2026-12-31")).filter((o) => ma(o) !== "moved" && ["done", "unmarked"].includes(MX.state(o))).length; } catch (e) {}
  return H.createElement(RCPcard, { d, extra, store: "rcp:" + n.child.id });
}
/* преподаватель: черновики лежат у ученика «Тест»; у остальных преподавателей блока нет */
function RCPteacher({ n }) {
  const nav = vn(), list = (n.students || []), T = list.find((s) => s.recapTest), dr = T && RCPparse(T.recapTest);
  const load = /itogi-load/.test(location.hash), ts = load && list.find((s) => /^тест$/i.test(String(s.name).trim()));
  if (load) return H.createElement(RCPload, { id: ts && ts.id });
  if (!dr || !dr.list) return null;
  return H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "lav", label: "Новогодние итоги", value: "Посмотреть до показа", onClick: () => nav.push({ render: () => H.createElement(RCPlist, { dr: dr.list, test: T.id }) }), icon: "ok" }));
}
function RCPload({ id }) {
  const [v, setV] = H.useState(""), [m, setM] = H.useState(id ? "" : "Нет ученика «Тест»");
  return H.createElement("div", { className: "mb-cards" }, H.createElement("textarea", { "aria-label": "Черновики итогов", value: v, onChange: (e) => setV(e.target.value), rows: 4, style: { width: "100%", border: "1px solid #ddd", borderRadius: 16, padding: 12 } }),
    H.createElement(MBCard, { cls: "lav", label: "Черновики итогов", value: m || "Сохранить", onClick: async () => { const d = RCPparse(v); if (!id || !d || !d.list) return setM("Не похоже на итоги"); try { await ap(id, { recapTest: JSON.stringify(d) }); setM("Сохранено: " + d.list.length); } catch (e) { setM("Не получилось: " + (e.code || e.message)); } } }));
}
function RCPlist({ dr, test }) {
  const n = Kt(), nav = vn(), [on, setOn] = H.useState(null), [ask, setAsk] = H.useState(false), [busy, setBusy] = H.useState(false);
  const pair = dr.map((d) => { const f = (n.students || []).filter((s) => !s.archived && s.id !== test && s.name === d.n); return { d, s: f.length === 1 ? f[0] : null }; });
  const given = pair.filter((p) => p.s && p.s.recap).length, CL = ["lav", "mint", "sky", "peach", "pink", "yel"];
  const give = async () => { if (busy) return; if (!ask) { setAsk(true); return; } setBusy(true); try { for (const p of pair) if (p.s) await ap(p.s.id, { recap: given ? null : JSON.stringify(p.d) }); tt(given ? "Итоги убраны" : "Готово"); } catch (e) { tt("Не получилось сохранить"); } setBusy(false); setAsk(false); };
  return H.createElement(H.Fragment, null, H.createElement(MBHead, { onBack: () => nav.pop() }), H.createElement(MBTitle, { t: "Итоги года", sub: given ? "Ученики увидят 30 декабря" : "Пока видите только вы" }),
    H.createElement("div", { className: "mb-cards" }, pair.map((p, i) => H.createElement(MBCard, { key: p.d.n, cls: CL[i % 6], label: p.s ? "Итоги 2026" : "Ученик не найден", value: p.d.n, onClick: () => setOn(p.d) }))),
    H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: given ? "peach" : "mint", label: given ? "Выдано: " + given : "Когда всё проверено", value: busy ? "Сохраняем" : ask ? "Нажмите ещё раз" : given ? "Убрать у учеников" : "Выдать ученикам", onClick: give })),
    H.createElement("div", { style: { height: 110 } }),
    on ? H.createElement(RCPshow, { d: on, extra: 0, store: "rcp:test:" + on.n, onClose: () => setOn(null) }) : null);
}
/* ===== /Новогодние итоги ===== */
/* ===== Мобильный Maomao Class: экраны по мокапу mob3 (8 дек 2026) ===== */
const MB_ST = { done: ["#3E9A6B", "Был"], paid: ["#3E9A6B", "Оплачен"], wait: ["#C07A2C", "Ждёт оплаты"], planned: ["#9A9A9A", "Впереди"], live: ["#5A7FD6", "Идёт сейчас"], unmarked: ["#C07A2C", "Без отметки"], missed: ["#C9566D", "Пропуск"], cancelled: ["#9A9A9A", "Отменён"] };
function MBStat({ k }) {
  const v = MB_ST[k] || MB_ST.planned;
  return H.createElement("span", { className: "mb-st", style: { color: v[0] } }, H.createElement("i", { style: { background: v[0] } }), v[1]);
}
const MB_PERSON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c1.2-3.6 4-5.4 7.2-5.4s6 1.8 7.2 5.4"/></svg>';
function MBHead({ onBack, onProfile, photo }) {
  if (!onBack && !onProfile) return H.createElement("div", { className: "mb-hd0" });
  return H.createElement("div", { className: "mb-hd" + (onBack ? " bk" : "") },
    onBack ? H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: onBack }, H.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, H.createElement("path", { d: "M15 5l-7 7 7 7" })))
      : onProfile ? H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick: onProfile }, photo ? H.createElement("img", { src: photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } })) : null);
}
function MBTitle({ t, sub, right }) {
  return H.createElement("div", { className: "mb-ti" }, H.createElement("div", { className: "mb-tt" }, H.createElement("h1", null, t), right || null), sub ? H.createElement("div", { className: "mb-sub" }, sub) : null);
}
function MBRow({ l, name, sub, right, arrow, onClick }) {
  return H.createElement(onClick ? "button" : "div", { className: "mb-ln", onClick },
    l != null ? H.createElement("span", { className: "mb-l" }, l) : null,
    H.createElement("span", { className: "mb-n" }, H.createElement("b", null, name), sub ? H.createElement("small", null, sub) : null),
    right || null, arrow ? H.createElement("span", { className: "mb-ch" }, "›") : null);
}
function MBKV({ k, v, c, onClick }) {
  return H.createElement(onClick ? "button" : "div", { className: "mb-ln mb-kv", onClick }, H.createElement("span", { className: "k" }, k), H.createElement("b", { style: c ? { color: c } : null }, v), onClick ? H.createElement("span", { className: "mb-ch" }, "›") : null);
}
const MBmin = (o) => (o.duration || 45) + " минут";
const MBlw = (k) => k + " " + MX.plural(k, "урок", "урока", "уроков").replace(/^\d+\s/, "");
function MBkey(n, o) {
  const s = MX.state(o);
  if (s === "cancelled" || s === "missed" || s === "live") return s;
  const p = MX.payInfo(n, o);
  if (s === "done" || s === "unmarked") return p.on && !p.all ? "wait" : s === "done" ? "paid" : "unmarked";
  return "planned";
}
/* полоска дней недели: день и число, точка — есть уроки */
function MBDays({ wk, sel, setSel, has, onWeek }) {
  const t = yt();
  return H.createElement("div", { className: "mb-days" },
    H.createElement("button", { className: "mb-wa", "aria-label": "Прошлая неделя", onClick: () => onWeek(-1) }, "‹"),
    H.createElement("div", { className: "mb-dg" }, [0, 1, 2, 3, 4, 5, 6].map((i) => { const d = st(wk, i); return H.createElement("button", { key: d, className: (d === sel ? "on" : "") + (d === t ? " now" : ""), onClick: () => setSel(d) }, H.createElement("span", null, MX.WD[MX.wd(d)]), H.createElement("b", null, MX.d(d).getDate()), H.createElement("i", { style: { opacity: has(d) ? 1 : 0 } })); })),
    H.createElement("button", { className: "mb-wa", "aria-label": "Следующая неделя", onClick: () => onWeek(1) }, "›"));
}
/* ===== ПРЕПОДАВАТЕЛЬ ===== */
/* цвет карточки урока по статусу — одинаково у преподавателя и ученика */
const MB_CL = { paid: "mint", done: "mint", wait: "peach", missed: "peach", cancelled: "grey", live: "sky", planned: "lav", unmarked: "yel" };
function MBProfBtn({ onClick, photo }) {
  return H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick }, photo ? H.createElement("img", { src: photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } }));
}
function MBTToday({ open }) {
  const n = Kt(), nav = vn(), t = yt(), d = MX.d(t), nm = sn($i());
  const [, tick] = H.useState(0);
  H.useEffect(() => { const i = setInterval(() => tick((x) => x + 1), 3e4); return () => clearInterval(i); }, []);
  const list = sa(n.range(t, t)).filter((o) => ma(o) !== "moved");
  const name = (o) => o.items.length > 1 ? o.title : n.nameOf(o.items[0].studentId);
  const next = list.find((o) => MX.state(o) !== "cancelled" && sn(o.time) + (o.duration || 45) > nm);
  const rest = list.filter((o) => o !== next);
  const waitAll = n.earnings(MMpayFrom(n), t).waitSum;
  const att = sa(n.range(st(t, -14), st(t, -1))).filter((o) => MX.state(o) === "unmarked");
  const nowLive = next && MX.state(next) === "live";
  const until = (o) => { const m = sn(o.time) - nm; return m <= 0 ? "Урок идёт сейчас" : m < 60 ? "Следующий урок · через " + m + " мин" : "Следующий урок · сегодня"; };
  const cards = [
    att.length ? H.createElement(MBCard, { key: "att", cls: "yel", label: "Без отметки", value: MBlw(att.length), sub: "Отметьте, был ли ученик", onClick: () => open(att[att.length - 1]), icon: "hw" }) : null,
    !MXMoney.hidden && waitAll ? H.createElement(MBCard, { key: "pay", cls: "peach", label: "Ждёт оплаты", value: MX.rub(waitAll), onClick: () => nav.setTab("income"), icon: "pay" }) : null].filter(Boolean);
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: "Сегодня", sub: MX.WDL[MX.wd(t)] + ", " + d.getDate() + " " + MX.MON[d.getMonth()] + (list.length ? " · " + MBlw(list.length) : ""), right: H.createElement(MBProfBtn, { onClick: () => nav.setTab("settings"), photo: n.settings.photo }) }),
    H.createElement(RCPteacher, { n }),
    next ? H.createElement("button", { className: "mb-hero2", onClick: () => open(next) },
        H.createElement("span", { className: "lb" }, nowLive ? "Урок идёт сейчас" : until(next)),
        H.createElement("b", null, next.time),
        H.createElement("span", { className: "s" }, [name(next), MBmin(next), MBlessonTitle(next) !== "Урок" ? MBlessonTitle(next) : null].filter(Boolean).join(" · ")))
      : H.createElement("div", { className: "mb-hero2 none" }, H.createElement("span", { className: "lb" }, "Сегодня"), H.createElement("b", { className: "sm" }, list.length ? "Уроки закончились" : "Уроков нет"), H.createElement("span", { className: "s" }, "Можно отдохнуть")),
    H.createElement("div", { className: "mb-cards" }, cards.length ? cards : H.createElement(MBCard, { cls: "mint", label: "Всё отмечено", value: "Долгов и отметок нет", icon: "ok" })),
    rest.length ? H.createElement("div", { className: "mb-lbl" }, "Уроки сегодня") : null,
    rest.length ? H.createElement("div", { className: "mb-cards" }, rest.map((o) => H.createElement(MBCard, { key: o.groupKey, cls: MB_CL[MBkey(n, o)], label: o.time + "–" + zi(o.time, o.duration || 45), value: name(o), sub: MBmin(o), right: H.createElement(MBStat, { k: MBkey(n, o) }), onClick: () => open(o) }))) : null,
    H.createElement("div", { style: { height: 110 } }));
}
function MBTSchedule({ open }) {
  const n = Kt(), t = yt();
  const [wk, setWk] = H.useState(al(t)), [sel, setSel] = H.useState(t), [one, setOne] = H.useState(false);
  const occ = sa(n.range(wk, st(wk, 6))).filter((o) => ma(o) !== "moved");
  const list = occ.filter((o) => o.date === sel);
  const name = (o) => o.items.length > 1 ? o.title : n.nameOf(o.items[0].studentId);
  const move = (k) => { const w = st(wk, 7 * k); setWk(w); setSel(w <= t && t <= st(w, 6) ? t : w); };
  const sd = MX.d(sel), dayName = (sel === t ? "Сегодня" : sel === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(sel)]) + ", " + sd.getDate() + " " + MX.MON[sd.getMonth()];
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: MX.MONN[MX.d(sel).getMonth()], right: wk !== al(t) ? H.createElement("button", { className: "mb-chip", onClick: () => { setWk(al(t)); setSel(t); } }, "Сегодня") : null }),
    H.createElement(MBDays, { wk, sel, setSel, has: (d) => occ.some((o) => o.date === d && MX.state(o) !== "cancelled"), onWeek: move }),
    H.createElement("div", { className: "mb-lbl" }, dayName),
    H.createElement("div", { className: "mb-cards" }, list.length ? list.map((o) => H.createElement(MBCard, { key: o.groupKey, cls: MB_CL[MBkey(n, o)], label: o.time + "–" + zi(o.time, o.duration || 45), value: name(o), sub: MBlessonTitle(o) !== "Урок" ? MBlessonTitle(o) : MBmin(o), right: H.createElement(MBStat, { k: MBkey(n, o) }), onClick: () => open(o) }))
      : H.createElement("div", { className: "mb-dayno", style: { margin: 0 } }, "Уроков нет")),
    H.createElement("button", { className: "mb-big", onClick: () => setOne(true) }, "+ Разовый урок"),
    H.createElement("div", { style: { height: 110 } }),
    one ? c.jsx(gx, { onClose: () => setOne(false), initialDate: sel }) : null);
}
/* аватар: фото или значок человека в пастельном кружке (свой цвет у каждого ученика) */
const MB_AVC = ["lav", "mint", "sky", "peach", "pink", "yel"];
function MBAv({ photo, tone, size }) {
  return H.createElement("span", { className: "mb-av " + (tone || "lav"), style: size ? { width: size, height: size } : null }, photo ? H.createElement("img", { src: photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } }));
}
const MB_PLUS = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const MB_BACK = () => H.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, H.createElement("path", { d: "M15 5l-7 7 7 7" }));
function MBTChat({ open }) {
  const n = Kt();
  const [ret] = H.useState(() => { const q = MX_RET; MX_RET = null; return q; }); /* вернулись из проверки */
  const [sel, setSel] = H.useState(ret ? ret.id : null), [card, setCard] = H.useState(!!ret), [back, setBack] = H.useState(!!ret), [add, setAdd] = H.useState(false);
  H.useLayoutEffect(() => { if (!ret) return; const m = document.querySelector(".mxm-main"); if (m) m.scrollTop = ret.y; window.scrollTo(0, ret.wy); }, []);
  const tones = {}; n.activeStudents.slice().sort((a, b) => a.name.localeCompare(b.name)).forEach((s2, i) => { tones[s2.id] = MB_AVC[i % MB_AVC.length]; });
  if (sel && card) return H.createElement("div", { className: "mxm-card" }, H.createElement(MBHead, { onBack: () => { setCard(false); setBack(false); } }), H.createElement(MXStudent, { key: sel, id: sel, open, tab0: back ? "hw" : "lessons" }));
  if (sel) {
    const s2 = n.studentsById[sel];
    if (!s2) { setSel(null); return null; }
    return H.createElement(H.Fragment, null,
      H.createElement("div", { className: "mb-bh mb-chh" },
        H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: () => setSel(null) }, H.createElement(MB_BACK)),
        H.createElement("button", { className: "who", onClick: () => setCard(true) }, H.createElement(MBAv, { photo: s2.photo, tone: tones[sel], size: 44 }),
          H.createElement("span", { className: "nm" }, H.createElement("b", null, s2.name), H.createElement("small", null, "Карточка ученика ›")))),
      H.createElement("div", { className: "mxf-chattab mb-tchat" }, c.jsx(xx, { padX: "px-5", messages: (n.messages || []).filter((m) => m.studentId === sel), mine: "teacher", teacherId: n.uid, studentId: sel, emptyText: (s2.parentUids || []).length ? "Напишите первое сообщение" : "Ученик ещё не вошёл в приложение — сообщения он увидит после входа" })));
  }
  const msgs = n.messages || [];
  const last = {};
  msgs.forEach((m) => { if (!last[m.studentId] || (m.at || 0) > (last[m.studentId].at || 0)) last[m.studentId] = m; });
  const when = (at) => { if (!at) return ""; const d = new Date(at), now = new Date(); if (d.toDateString() === now.toDateString()) return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); const y = new Date(now); y.setDate(now.getDate() - 1); if (d.toDateString() === y.toDateString()) return "вчера"; return d.getDate() + " " + MX.MON[d.getMonth()].slice(0, 3); };
  const list = n.activeStudents.slice().sort((a, b) => ((last[b.id] || {}).at || 0) - ((last[a.id] || {}).at || 0) || a.name.localeCompare(b.name));
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: "Чат", right: H.createElement("button", { className: "mb-rb", "aria-label": "Новый ученик", onClick: () => setAdd(true), dangerouslySetInnerHTML: { __html: MB_PLUS } }) }),
    list.length ? H.createElement("div", { className: "mb-list mb-chl" }, list.map((s2) => { const m = last[s2.id], u = (n.unreadBy[s2.id] || 0) + MXattOf(n, s2.id);
      return H.createElement("button", { key: s2.id, className: "mb-ln mb-chat" + (u ? " new" : ""), onClick: () => { setSel(s2.id); setCard(false); } },
        H.createElement(MBAv, { photo: s2.photo, tone: tones[s2.id] }),
        H.createElement("span", { className: "mb-n" }, H.createElement("span", { className: "r1" }, H.createElement("b", null, s2.name), H.createElement("small", null, m ? when(m.at) : "")),
          H.createElement("span", { className: "r2" }, H.createElement("small", null, m ? (m.from === "teacher" ? "Вы: " : "") + (m.deleted ? "Сообщение удалено" : m.text || "Фото") : "Нет сообщений"), u ? H.createElement("em", null, u) : null)));
    })) : H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "lav", label: "Чат", value: "Учеников пока нет", sub: "Нажмите +, чтобы добавить", onClick: () => setAdd(true) })),
    H.createElement("div", { style: { height: 110 } }),
    add ? c.jsx(Cx, { onClose: () => setAdd(false), onCreated: (id) => setSel(id) }) : null);
}
function MBTIncome() {
  const n = Kt(), t = yt(), d0 = MX.d(t);
  const months = MXmonthList(n, d0);
  const [mi, setMi] = H.useState(months.length - 1), [pick, setPick] = H.useState(false);
  const iso = (x) => x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0");
  const E1 = (M) => { const ms = iso(M), me0 = iso(new Date(M.getFullYear(), M.getMonth() + 1, 0)), me = me0 < t ? me0 : t; return ms <= t ? n.earnings(ms, me) : { sum: 0, n: 0, waitSum: 0 }; };
  const M = months[mi], cm = mi === months.length - 1, E = E1(M);
  const F = cm ? n.earnings(t, iso(new Date(M.getFullYear(), M.getMonth() + 1, 0))) : null;
  const P = mi > 0 ? months[mi - 1] : null;
  const waitAll = cm ? n.earnings(MMpayFrom(n), t).waitSum : 0;
  if (MXMoney.hidden) return H.createElement(H.Fragment, null, H.createElement(MBHead, null), H.createElement(MBTitle, { t: "Доход" }), H.createElement("button", { className: "mb-big st", onClick: () => MXMoney.set(false) }, "Показать суммы"));
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: "Доход", right: H.createElement("button", { className: "mb-chip", onClick: () => setPick(true) }, MX.MONN[M.getMonth()], M.getFullYear() !== d0.getFullYear() ? " " + M.getFullYear() : "", " ▾") }),
    pick ? H.createElement(MXMonthWheel, { list: months, value: mi, onPick: (i) => { setMi(i); setPick(false); }, onClose: () => setPick(false) }) : null,
    H.createElement("div", { className: "mb-hero mint" }, H.createElement("span", null, "Получено"), H.createElement("b", null, MX.rub(E.sum)), H.createElement("small", null, MBlw(E.n))),
    H.createElement("div", { className: "mb-cards" },
      cm ? H.createElement(MBCard, { cls: waitAll ? "peach" : "grey", label: "Ждёт оплаты", value: MX.rub(waitAll || 0), sub: waitAll ? "Отметьте оплату в уроке" : "Все уроки оплачены", icon: "pay" }) : H.createElement(MBCard, { cls: E.waitSum ? "peach" : "grey", label: "Не оплачено", value: MX.rub(E.waitSum || 0), icon: "pay" }),
      F ? H.createElement(MBCard, { cls: "lav", label: "Ещё до конца месяца", value: MX.rub(F.aheadSum || 0), sub: "По расписанию", icon: "cal" }) : null,
      P ? H.createElement(MBCard, { cls: "sky", label: MX.MONN[P.getMonth()], value: MX.rub(E1(P).sum), sub: "Прошлый месяц", onClick: () => setMi(mi - 1), icon: "book" }) : null),
    H.createElement("div", { style: { height: 110 } }));
}
/* ===== УЧЕНИК ===== */
/* одна стандартная карточка ученика: подпись, крупное значение, пояснение */
const MB_CIC = { hw: '<path d="M5.5 4.5h11a2 2 0 0 1 2 2v13h-11a2 2 0 0 1-2-2z"/><path d="M5.5 8h-1M5.5 12h-1M5.5 16h-1M10 9h5M10 12.5h5"/>', words: '<rect x="3.5" y="7" width="13" height="13" rx="2.5"/><path d="M7.5 7V6a2.5 2.5 0 0 1 2.5-2.5h8A2.5 2.5 0 0 1 20.5 6v8a2.5 2.5 0 0 1-2.5 2.5h-1.5"/><path d="M7 13.5h6"/>', pay: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/>', book: '<path d="M4 6c3-1.5 5.5-1.5 8 0v13c-2.5-1.5-5-1.5-8 0zM20 6c-3-1.5-5.5-1.5-8 0v13c2.5-1.5 5-1.5 8 0z"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', cal: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>', chat: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V16h0A2 2 0 0 1 5 14z"/>', plus: '<path d="M12 6v12M6 12h12"/>' };
function MBCard({ cls, label, value, sub, onClick, right, icon, bar }) {
  return H.createElement(onClick ? "button" : "div", { className: "mb-card " + (cls || "") + (icon ? " wi" : ""), onClick },
    icon ? H.createElement("span", { className: "ic" }, H.createElement("svg", { viewBox: "0 0 24 24", dangerouslySetInnerHTML: { __html: MB_CIC[icon] } })) : null,
    H.createElement("span", { className: "tx" }, H.createElement("span", { className: "lb" }, label), H.createElement("b", null, value), sub ? H.createElement("small", null, sub) : null, bar != null ? H.createElement("span", { className: "mb-cbar" }, H.createElement("i", { style: { width: Math.round(bar * 100) + "%" } })) : null),
    right || (onClick ? H.createElement("span", { className: "ar" }, "›") : null));
}
function MBlessonTitle(o) { return String((o.items[0] && o.items[0].topic) || "Урок").replace("Повторение · Повторение", "Повторение"); }
/* ===== УЧЕНИК, вариант B: Главная · Учёба · Чат ===== */
const MBF_TABS = [["home", "Главная", "home"], ["materials", "Учёба", "book"], ["messages", "Чат", "chat"]];
function MBSwb(n) {
  const wbD = MXFwb(n), cur = MXWBcur(n);
  /* «Задано» — только то, что преподаватель задал (если задал одни слова, карточки тетради нет) */
  return cur && cur.hw && !(wbD.data || []).some((x) => x.key === cur.key && x.studentId === n.child.id) ? cur : null;
}
function MBSopenWB(n, nav, w) { nav.push({ render: () => H.createElement(MXWBLesson, { L: w.L, d: w.d, onBack: () => nav.pop(), onSubmit: (res) => MXWBsubmit(n, w.L, res) }) }); }
function MBSToday({ onAvatar }) {
  const n = bs(), nav = vn(), t = yt(), nm = sn($i()), d = MX.d(t);
  const [wk, setWk] = H.useState(al(t)), [sel, setSel] = H.useState(t);
  const live = (o) => ma(o) !== "moved" && MX.state(o) !== "cancelled";
  const next = sa(n.range(t, st(t, 60))).filter((o) => live(o) && (o.date > t || sn(o.time) + (o.duration || 45) > nm))[0];
  const tname = (n.settings.name || "").trim() || "Преподаватель";
  const first = String((n.child && n.child.name) || n.user.displayName || "").trim().split(/\s+/)[0];
  const waits = MXFwaits(n), sum = waits.reduce((a, l) => a + wE(n.child, l), 0);
  const wbNow = MBSwb(n), wAll = MXFwbAll(n);
  const wKey = n.child && n.child.wbHw && n.child.wbHw.words ? MXhwWKey(n.child.wbHw) : "", wHw = wKey && MXwWords(wKey).length ? n.child.wbHw : null;
  const wL = wHw ? MaoMat_READY[wKey] : null, wN = wHw ? MXwWords(wKey).length : 0, wK = wHw ? MXwKnown(wAll.data, n.child.id, wKey, (n.user && n.user.uid) || St()).size : 0;
  const cur = MBScur(n);
  MXwHard = MXhardList((n.child && n.child.hardW) || []);
  const hK = MXwHard.length ? MXwKnown(wAll.data, n.child.id, "hard", (n.user && n.user.uid) || St()) : new Set(), hLeft = MXwHard.filter((x) => !hK.has(x.h)).length;
  const hL = { key: "hard", num: 0, titleRu: "Сложные слова", words: MXwHard };
  H.useEffect(() => { if (!wKey) return; const id = setTimeout(() => MXwLoad(wKey), 600); return () => clearTimeout(id); }, [wKey]); /* звук слов — заранее */
  const occ = sa(n.range(wk, st(wk, 6))).filter(live);
  const dayL = occ.filter((o) => o.date === sel && !(next && o.groupKey === next.groupKey && o.date === next.date));
  const dayW = (x) => x === t ? "Сегодня" : x === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(x)] + ", " + MX.dl(x);
  const nowLive = next && MX.state(next) === "live";
  const openL = (o) => nav.push({ render: () => H.createElement(MXFLesson, { o }) });
  const wbN = wbNow ? String(wbNow.key.split(":")[0]).replace(/\D+/g, "") : "";
  const study = [
    wbNow ? H.createElement(MBCard, { key: "hw", cls: "yel", label: "Тетрадь " + wbN + " · " + (wbNow.L.num ? "урок " + wbNow.L.num : "повторение"), value: wbNow.L.titleRu || "Выполнить задание", onClick: () => MBSopenWB(n, nav, wbNow), icon: "hw", right: H.createElement("span", { className: "mb-pill" }, "Задано") }) : null,
    wL ? H.createElement(MBCard, { key: "w", cls: "mint", label: "Слова · " + (wL.num ? "урок " + wL.num : "повторение"), value: "Выучено " + wK + " из " + wN, bar: wN ? wK / wN : 0, onClick: () => nav.push({ render: () => H.createElement(MXWordsPage, { n, L: wL, onBack: () => nav.pop() }) }), icon: "words", right: H.createElement("span", { className: "mb-pill" }, wK >= wN ? "Готово" : "Задано") }) : null,
    hLeft ? H.createElement(MBCard, { key: "hard", cls: "pink", label: "Сложные слова", value: "Выучено " + (MXwHard.length - hLeft) + " из " + MXwHard.length, bar: (MXwHard.length - hLeft) / MXwHard.length, onClick: () => nav.push({ render: () => H.createElement(MXWordsPage, { n, L: hL, onBack: () => nav.pop() }) }), icon: "words", right: H.createElement("span", { className: "mb-pill" }, "Задано") }) : null,
    cur ? H.createElement(MBCard, { key: "tb", cls: "sky", label: "Учебник " + cur.num + " · " + (cur.L.label === "Повторение" ? "повторение" : cur.L.label.toLowerCase()), value: cur.L.ru || cur.L.label, onClick: () => cur.R ? MaoMat_openLesson(nav, cur.R, !0) : nav.setTab("materials"), icon: "book", right: H.createElement("span", { className: "mb-pill" }, "Сейчас") }) : null].filter(Boolean);
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: first ? "Привет, " + first + "!" : "Главная", sub: MX.WDL[MX.wd(t)] + ", " + d.getDate() + " " + MX.MON[d.getMonth()], right: H.createElement("button", { className: "mb-rb", "aria-label": "Профиль", onClick: onAvatar }, n.child && n.child.photo ? H.createElement("img", { src: n.child.photo, alt: "" }) : H.createElement("span", { dangerouslySetInnerHTML: { __html: MB_PERSON } })) }),
    H.createElement(RCPhome, { n }),
    next ? H.createElement("button", { className: "mb-hero2", onClick: () => openL(next) },
        H.createElement("span", { className: "lb" }, nowLive ? "Урок идёт сейчас" : next.date === t ? "Сегодня урок" : "Следующий урок · " + dayW(next.date).toLowerCase()),
        H.createElement("b", null, next.time),
        H.createElement("span", { className: "s" }, [tname, MBmin(next)].join(" · ")),
        next.meetUrl ? H.createElement("a", { className: "mb-bk", href: Rl(next.meetUrl), target: "_blank", rel: "noopener", onClick: (e) => e.stopPropagation() }, "Присоединиться") : null)
      : H.createElement("div", { className: "mb-hero2 none" }, H.createElement("span", { className: "lb" }, "Уроков пока нет"), H.createElement("b", { className: "sm" }, "Отдыхаем"), H.createElement("span", { className: "s" }, "Преподаватель добавит урок в расписание")),
    study.length ? H.createElement("div", { className: "mb-lbl" }, "Учёба") : null,
    study.length ? H.createElement("div", { className: "mb-cards" }, study) : null,
    sum ? H.createElement("div", { className: "mb-lbl" }, "Оплата") : null,
    sum ? H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "peach", label: "К оплате · " + MBlw(waits.length), value: MX.rub(sum), onClick: () => nav.push({ render: () => H.createElement(MBSPay, { onBack: () => nav.pop() }) }), icon: "pay", right: H.createElement("span", { className: "mb-pill" }, "Оплатить") })) : null,
    H.createElement("div", { style: { height: 110 } }));
}
/* текущий урок учебника ученика (для «Продолжить» на главной) */
function MBScur(n) {
  const tb = ["mm_hy6", "mm_hy5", "mm_hy4", "mm_hy3", "mm_hy2", "mm_hy1"].find((id) => (n.child.books || []).includes(id) && MaoMat_tb(id) && MXcurLesson(n, id));
  if (!tb) return null;
  const cn = MXcurLesson(n, tb), L = MaoMat_lessonName(MaoMat_tb(tb), cn);
  return L ? { tb, num: String(MaoMat_label(MaoMat_tb(tb))).replace(/\D+/g, ""), L, R: MaoMat_READY[tb + ":" + cn] } : null;
}
function MBSSchedule() {
  const n = bs(), nav = vn(), t = yt();
  const [wk, setWk] = H.useState(al(t)), [sel, setSel] = H.useState(t);
  const occ = sa(n.range(wk, st(wk, 6))).filter((o) => ma(o) !== "moved");
  const list = occ.filter((o) => o.date === sel);
  const move = (k) => { const w = st(wk, 7 * k); setWk(w); setSel(w <= t && t <= st(w, 6) ? t : w); };
  const key = (o) => { const s = MX.state(o), l = o.items[0] || {}; if (s === "done" || s === "unmarked") return MMpayWait(l, n.child, { settings: n.settings || {} }) ? "wait" : "done"; return s === "missed" || s === "cancelled" || s === "live" ? s : "planned"; };
  const CL = { done: "mint", wait: "peach", missed: "peach", cancelled: "grey", live: "sky", planned: "lav" };
  const nextAfter = sa(n.range(st(sel, 1), st(sel, 60))).filter((o) => ma(o) !== "moved" && MX.state(o) !== "cancelled")[0];
  const sd = MX.d(sel), dayName = (sel === t ? "Сегодня" : sel === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(sel)]) + ", " + sd.getDate() + " " + MX.MON[sd.getMonth()];
  const card = (o, i) => H.createElement(MBCard, { key: o.groupKey + i, cls: CL[key(o)], label: o.time + "–" + zi(o.time, o.duration || 45), value: MBlessonTitle(o), sub: MBmin(o), right: H.createElement(MBStat, { k: key(o) }), onClick: () => nav.push({ render: () => H.createElement(MXFLesson, { o }) }) });
  const other = occ.filter((o) => o.date !== sel && MX.state(o) !== "cancelled");
  const wkCard = (o, i) => H.createElement(MBCard, { key: "w" + o.groupKey + i, cls: CL[key(o)], label: (o.date === t ? "Сегодня" : o.date === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(o.date)] + ", " + MX.dl(o.date)) + " · " + o.time, value: MBlessonTitle(o), sub: MBmin(o), right: H.createElement(MBStat, { k: key(o) }), onClick: () => setSel(o.date) });
  return H.createElement(H.Fragment, null,
    H.createElement(MBHead, null),
    H.createElement(MBTitle, { t: MX.MONN[MX.d(sel).getMonth()], right: wk !== al(t) ? H.createElement("button", { className: "mb-chip", onClick: () => { setWk(al(t)); setSel(t); } }, "Сегодня") : null }),
    H.createElement(MBDays, { wk, sel, setSel, has: (d) => occ.some((o) => o.date === d && MX.state(o) !== "cancelled"), onWeek: move }),
    H.createElement("div", { className: "mb-lbl" }, dayName),
    H.createElement("div", { className: "mb-cards" },
      list.length ? list.map(card) : H.createElement("div", { className: "mb-card grey mb-none" }, H.createElement("span", { className: "tx" }, H.createElement("b", null, "Уроков нет"), H.createElement("small", null, "В этот день занятий нет"))),
      !list.length && nextAfter && !other.some((o) => o.date > sel) ? H.createElement(MBCard, { cls: "lav", label: "Ближайший урок", value: (nextAfter.date === t ? "Сегодня" : nextAfter.date === st(t, 1) ? "Завтра" : MX.WDL[MX.wd(nextAfter.date)] + ", " + MX.dl(nextAfter.date)) + " в " + nextAfter.time, sub: MBlessonTitle(nextAfter) + " · " + MBmin(nextAfter), onClick: () => { const w = al(nextAfter.date); setWk(w); setSel(nextAfter.date); } }) : null),
    other.length ? H.createElement("div", { className: "mb-lbl" }, "Ещё на этой неделе") : null,
    other.length ? H.createElement("div", { className: "mb-cards" }, other.map(wkCard)) : null,
    H.createElement("div", { style: { height: 110 } }));
}
function MBSPay({ onBack }) {
  const n = bs();
  const cl = window.__mmDemoClaims ? { data: window.__mmDemoClaims } : Mr(rs("payClaims", "uid", "==", n.user.uid), [n.user.uid]);
  const [busy, setBusy] = H.useState(false);
  const mine = (cl.data || []).filter((c2) => c2.studentId === n.child.id).sort((a, b) => (b.at || 0) - (a.at || 0));
  const pend = mine.filter((c2) => c2.status === "pending");
  const waits = MXFwaits(n);
  const sum = waits.reduce((a, l) => a + wE(n.child, l), 0);
  const pendSum = pend.reduce((a, c2) => a + (c2.amount || 0), 0);
  const S = n.settings || {}, has = !!(S.payPhone || "").trim();
  const copy = async (v) => { try { await navigator.clipboard.writeText(v); tt("Скопировано"); } catch (e) { tt(v); } };
  const send = async () => { setBusy(true); try { await MMclaimCreate({ teacherId: n.child.teacherId, studentId: n.child.id, amount: sum, lessons: waits }); tt("Отправили преподавателю"); } catch (e) { tt("Не получилось отправить. Попробуйте ещё раз"); } setBusy(false); };
  const ST = { pending: ["Проверяется", "#C07A2C"], confirmed: ["Оплачено", "#3E9A6B"], rejected: ["Не найдено", "#C9566D"] };
  const fmtAt = (c2) => { const d = new Date(c2.at || 0); return d.getDate() + " " + MX.MON[d.getMonth()]; };
  return H.createElement(H.Fragment, null,
    onBack ? H.createElement("div", { className: "mb-bh" }, H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: onBack }, H.createElement("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, H.createElement("path", { d: "M15 5l-7 7 7 7" }))), H.createElement("h1", null, "Оплата"))
      : [H.createElement(MBHead, { key: "h" }), H.createElement(MBTitle, { key: "t", t: "Оплата" })],
    sum ? H.createElement("div", { className: "mb-hero peach" }, H.createElement("span", null, "К оплате"), H.createElement("b", null, MX.rub(sum)), H.createElement("small", null, MBlw(waits.length)),
      null)
      : H.createElement("div", { className: "mb-hero mint" }, H.createElement("span", null, "Оплата"), H.createElement("b", { className: "sm" }, "Всё оплачено")),
    has ? H.createElement("div", { className: "mb-list mb-gap" },
      H.createElement(MBKV, { k: "Перевод по номеру", v: S.payPhone, onClick: () => copy(S.payPhone.replace(/[^\d+]/g, "")) }),
      S.payName ? H.createElement(MBKV, { k: "Получатель", v: MMbankName(S.payName) }) : null,
      S.payBank ? H.createElement(MBKV, { k: "Банк", v: S.payBank }) : null) : null);
}

/* профиль и настройки на телефоне: одинаковые у ученика и преподавателя — карточка, разделы цветными карточками, выход */
function MBtz() {
  let z = "", off = "";
  try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; off = new Intl.DateTimeFormat("ru-RU", { timeZone: z, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName").value; } catch (e) {}
  return (z.split("/").pop() || "").replace(/_/g, " ") + (off ? " · " + off : "");
}
function MBProfileBody({ onBack, who, email, avatar, children }) {
  return H.createElement(H.Fragment, null,
    H.createElement("div", { className: "mb-bh" }, H.createElement("button", { className: "mb-rb", "aria-label": "Назад", onClick: onBack }, H.createElement(MB_BACK)), H.createElement("h1", null, "Профиль")),
    H.createElement("div", { className: "mb-me" }, H.createElement("span", { className: "avp" }, avatar),
      H.createElement("span", { style: { minWidth: 0 } }, H.createElement("b", null, who), H.createElement("small", null, email), H.createElement("em", null, "Нажмите на фото, чтобы сменить"))),
    children,
    H.createElement("div", { className: "mb-lbl" }, "Аккаунт"),
    H.createElement("div", { className: "mb-cards" },
      H.createElement(MBCard, { cls: "mint", label: "Часовой пояс", value: MBtz(), sub: "Время уроков показано по нему", icon: "cal" }),
      H.createElement("button", { className: "mb-card mb-outc", onClick: () => Jp(wr) }, H.createElement("span", { className: "tx" }, H.createElement("b", null, "Выйти из аккаунта")))),
    H.createElement("div", { style: { height: 110 } }));
}
function MBSProfile({ onBack }) {
  const n = bs(), who = (n.child && n.child.name) || n.user.displayName || n.user.email, tn = (n.settings.name || "").trim();
  return Dc.createPortal(H.createElement("div", { className: "mb-layer mmx mxm" },
    H.createElement(MBProfileBody, { onBack, who, email: n.user.email,
      avatar: c.jsx(rx, { label: who, src: n.child && n.child.photo, size: 56, onPick: (m) => yD(n.child.id, m), onRemove: () => yD(n.child.id, null) }) },
      n.kids.length > 1 ? H.createElement(H.Fragment, null, H.createElement("div", { className: "mb-lbl" }, "Кабинеты"), H.createElement("div", { className: "mb-cards" }, n.kids.map((k, i) => H.createElement(MBCard, { key: k.id, cls: MB_AVC[(i + 1) % MB_AVC.length], label: k.id === n.child.id ? "Открыт сейчас" : "Кабинет", value: k.name, onClick: k.id === n.child.id ? null : () => { n.setChildId(k.id); onBack(); } })))) : null)), Ac());
}
function MBTProfile() {
  const n = Kt(), nav = vn(), who = (n.settings.name || n.user.displayName || "").trim() || n.user.email;
  const TD = sx(["teachers", n.user.uid], [n.user.uid]), owner = !!(TD.data && !TD.data.invite);
  const [name, setName] = H.useState(n.settings.name || n.user.displayName || ""), [inv, setInv] = H.useState(false);
  const dirty = name.trim() && name.trim() !== (n.settings.name || n.user.displayName || "").trim();
  const save = async () => { try { await $h({ name: name.trim() }); tt("Сохранено"); } catch (e) { tt("Не получилось сохранить"); } };
  return H.createElement(MBProfileBody, { onBack: () => nav.setTab("today"), who, email: n.user.email,
    avatar: c.jsx(rx, { label: who, src: n.settings.photo, size: 56, onPick: (m) => $h({ photo: m }), onRemove: () => $h({ photo: null }) }) },
    H.createElement("div", { className: "mb-lbl" }, "Для учеников"),
    H.createElement("div", { className: "mb-cards" },
      H.createElement("label", { className: "mb-card lav mb-inp" }, H.createElement("span", { className: "tx" }, H.createElement("span", { className: "lb" }, "Имя в чате и расписании ученика"), H.createElement("input", { value: name, onChange: (e) => setName(e.target.value.slice(0, 60)), placeholder: "Как к вам обращаться" })),
        dirty ? H.createElement("button", { className: "mb-go", onClick: (e) => { e.preventDefault(); save(); } }, "Сохранить") : null)),
    owner ? H.createElement("div", { className: "mb-lbl" }, "Коллеги") : null,
    owner ? H.createElement("div", { className: "mb-cards" }, H.createElement(MBCard, { cls: "sky", label: "Новый преподаватель", value: "Пригласить коллегу", sub: "Ссылка на собственный кабинет", icon: "plus", onClick: () => setInv(true) })) : null,
    inv ? c.jsx(MM_TeacherInvite, { onClose: () => setInv(false) }) : null);
}
