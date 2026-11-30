/*
  GSAP — point d'entrée unique.
  On enregistre ici les plugins une seule fois (ScrollTrigger, SplitText, useGSAP)
  puis on ré-exporte tout pour que les composants importent depuis ce fichier.
*/
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'expo.out', duration: 1.1 })

export { gsap, ScrollTrigger, SplitText, useGSAP }
