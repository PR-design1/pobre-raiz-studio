import React from 'react';
import {Composition} from 'remotion';
import './config/fonts';
import {FORMATS, FPS, secondsToFrames} from './config/video';
import {StructureTest} from './compositions/tests/StructureTest';
import {EP001, EP001_FRAMES} from './compositions/episodes/EP001';
import {EP002, EP002_FRAMES} from './compositions/episodes/EP002';
import {EP003, EP003_FRAMES} from './compositions/episodes/EP003';
import {EP004, EP004_FRAMES} from './compositions/episodes/EP004';
import {EP005, EP005_FRAMES} from './compositions/episodes/EP005';
import {EP006, EP006_FRAMES} from './compositions/episodes/EP006';
import {CAUSOS001, CAUSOS001_FRAMES} from './compositions/episodes/CAUSOS001';
import {CAUSOS002, CAUSOS002_FRAMES} from './compositions/episodes/CAUSOS002';
import {CAUSOS003, CAUSOS003_FRAMES} from './compositions/episodes/CAUSOS003';
import {EP007, EP007_FRAMES} from './compositions/episodes/EP007';
import {EP010, EP010_FRAMES} from './compositions/episodes/EP010';
import {HISTORIA02, HISTORIA02_FRAMES} from './compositions/episodes/HISTORIA02';
import {EP012, EP012_FRAMES} from './compositions/episodes/EP012';
import {EP012Thumbnail} from './compositions/thumbnails/EP012Thumbnail';
import {PeDeMangaTeste, PeDeMangaPropsTeste} from './compositions/tests/PeDeMangaTeste';
import {HISTORIA01, HISTORIA01_FRAMES} from './compositions/episodes/HISTORIA01';
import {EP009, EP009_FRAMES} from './compositions/episodes/EP009';
import {BOASVINDAS, BOASVINDAS_FRAMES} from './compositions/episodes/BOASVINDAS';
import {BoasVindasTrailer, TRAILER_FRAMES} from './compositions/episodes/BoasVindasTrailer';
import {LONGO01, LONGO01_FRAMES} from './compositions/episodes/LONGO01';
import {LONGO01Cut, cutFrames} from './compositions/episodes/LONGO01Cut';
import {EP001Thumbnail} from './compositions/thumbnails/EP001Thumbnail';
import {EP002Thumbnail} from './compositions/thumbnails/EP002Thumbnail';
import {EP003Thumbnail} from './compositions/thumbnails/EP003Thumbnail';
import {EP004Thumbnail} from './compositions/thumbnails/EP004Thumbnail';
import {EP005Thumbnail} from './compositions/thumbnails/EP005Thumbnail';
import {EP006Thumbnail} from './compositions/thumbnails/EP006Thumbnail';
import {BoasVindasThumbnail} from './compositions/thumbnails/BoasVindasThumbnail';
import {LONGO01Thumbnail} from './compositions/thumbnails/LONGO01Thumbnail';
import {CAUSOS001Thumbnail} from './compositions/thumbnails/CAUSOS001Thumbnail';
import {CAUSOS002Thumbnail} from './compositions/thumbnails/CAUSOS002Thumbnail';
import {HISTORIA01Thumbnail} from './compositions/thumbnails/HISTORIA01Thumbnail';
import {EP009Thumbnail} from './compositions/thumbnails/EP009Thumbnail';
import {CAUSOS003ThumbB, CAUSOS003ThumbC, EP007ThumbB, EP007ThumbC, CAUSOS004ThumbB, CAUSOS004ThumbC, EP010ThumbB, EP010ThumbC, EP008ThumbB, EP008ThumbC, CAUSOS005ThumbB, CAUSOS005ThumbC, EP011ThumbB, EP011ThumbC, HISTORIA02ThumbB, HISTORIA02ThumbC, LONGO02ThumbB, LONGO02ThumbC} from './compositions/thumbnails/Semana2ThumbsOpcoes';
import {CAUSOS003Thumbnail, EP007Thumbnail, CAUSOS004Thumbnail, HISTORIA02Thumbnail, EP010Thumbnail, EP008Thumbnail, CAUSOS005Thumbnail, LONGO02Thumbnail, EP011Thumbnail} from './compositions/thumbnails/Semana2Thumbnails';
import {SrJurosExpressionSheet, SrJurosPoseSheet} from './compositions/tests/SrJurosTest';
import {HandSheet} from './compositions/tests/HandSheet';
import {MaosTeste} from './compositions/tests/MaosTeste';
import {MaosZoom} from './compositions/tests/MaosZoom';
import {RodoviariaTeste, CeiaTeste, NatalPropsTeste} from './compositions/tests/Longo02Teste';
import {HolandaTeste, LondresTeste, NovaYorkTeste, BolhasPropsTeste} from './compositions/tests/Historia02Teste';
import {PixSalaTeste, PixTelaTeste} from './compositions/tests/PixTeste';
import {MuseuNatalTeste} from './compositions/tests/MuseuNatalTeste';
import {CarroAppTeste, RendaPropsTeste} from './compositions/tests/CarroAppTeste';
import {FirmaTeste} from './compositions/tests/FirmaTeste';
import {BetoTeste} from './compositions/tests/BetoTeste';
import {ListaTetoTeste} from './compositions/tests/ListaTetoTeste';
import {LojaNatalTeste} from './compositions/tests/LojaNatalTeste';
import {ChurrascoTeste, PrimoPropsTeste} from './compositions/tests/ChurrascoTeste';
import {FamiliaRaizTeste} from './compositions/tests/FamiliaRaizTeste';
import {BochechaTeste} from './compositions/tests/BochechaTeste';
import {ShoppingTest} from './compositions/tests/ShoppingTest';
import {WalkSheet} from './compositions/tests/WalkSheet';
import {GripSheet} from './compositions/tests/GripSheet';
import {HairSheet} from './compositions/tests/HairSheet';
import {StyleSheet} from './compositions/tests/StyleSheet';
import {StyleSheet2} from './compositions/tests/StyleSheet2';
import {ElencoTeste} from './compositions/tests/ElencoTeste';
import {CarroTeste} from './compositions/tests/CarroTeste';
import {MuseuTeste} from './compositions/tests/MuseuTeste';
import {AnimTiposTeste} from './compositions/tests/AnimTiposTeste';
import {Super90Teste} from './compositions/tests/Super90Teste';
import {Coz93Teste} from './compositions/tests/Coz93Teste';
import {GolpeTeste} from './compositions/tests/GolpeTeste';
import {HistoriaAnimTeste} from './compositions/tests/HistoriaAnimTeste';
import {ExpressoesTeste} from './compositions/tests/ExpressoesTeste';
import {MotionTesteAntes, MotionTesteDepois} from './compositions/tests/MotionTeste';
import {GiroTeste, GiroAnim} from './compositions/tests/GiroTeste';
import {GiroElencoTeste} from './compositions/tests/GiroElencoTeste';
import {RuaTest, RuaOverview} from './compositions/tests/RuaTest';
import {EndCard} from './scenes/EndCard';
import {sub60} from './scenes/Sub60';
import {EstanteTest} from './compositions/tests/EstanteTest';
import {CalendarioTest} from './compositions/tests/CalendarioTest';
import {NarrativeKitTest, KIT_DURATION} from './compositions/tests/NarrativeKitTest';
import {JurecoCharacterTest, JurecoSheet, JURECO_TEST_DURATION} from './compositions/tests/JurecoCharacterTest';
import {SetsTest, SetsTestHorizontal, SETS_TEST_DURATION} from './compositions/tests/SetsTest';
import {ZeRaizCharacterTest, ZeRaizExpressionSheet, ZeRaizPoseSheet, ZE_TEST_DURATION} from './compositions/tests/ZeRaizCharacterTest';

const EP003_S60 = sub60(EP003);
const EP004_S60 = sub60(EP004);
const EP005_S60 = sub60(EP005);
const EP006_S60 = sub60(EP006);
const EP009_S60 = sub60(EP009);
const LONGO01_S60 = sub60(LONGO01);
const CAUSOS001_S60 = sub60(CAUSOS001);
const CAUSOS002_S60 = sub60(CAUSOS002);
const CAUSOS003_S60 = sub60(CAUSOS003);
const EP007_S60 = sub60(EP007);
const EP010_S60 = sub60(EP010);
const HISTORIA02_S60 = sub60(HISTORIA02);
const EP012_S60 = sub60(EP012);
const HISTORIA01_S60 = sub60(HISTORIA01);
const BOASVINDAS_S60 = sub60(BOASVINDAS);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="LONGO01" component={LONGO01} durationInFrames={LONGO01_FRAMES} fps={FPS} width={FORMATS.horizontal.width} height={FORMATS.horizontal.height} defaultProps={{captions: true}} />
      <Composition id="LONGO01Corte1" component={LONGO01Cut} durationInFrames={cutFrames('corte1')} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{cut: 'corte1' as const}} />
      <Composition id="LONGO01Corte2" component={LONGO01Cut} durationInFrames={cutFrames('corte2')} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{cut: 'corte2' as const}} />
      <Composition id="EP004" component={EP004} durationInFrames={EP004_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="BoasVindasTrailer" component={BoasVindasTrailer} durationInFrames={TRAILER_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="BOASVINDAS" component={BOASVINDAS} durationInFrames={BOASVINDAS_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="CAUSOS001" component={CAUSOS001} durationInFrames={CAUSOS001_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CAUSOS002" component={CAUSOS002} durationInFrames={CAUSOS002_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CAUSOS003" component={CAUSOS003} durationInFrames={CAUSOS003_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CAUSOS003S60" component={CAUSOS003_S60} durationInFrames={CAUSOS003_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP007" component={EP007} durationInFrames={EP007_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP007S60" component={EP007_S60} durationInFrames={EP007_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP010" component={EP010} durationInFrames={EP010_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP010S60" component={EP010_S60} durationInFrames={EP010_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="HISTORIA02" component={HISTORIA02} durationInFrames={HISTORIA02_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="HISTORIA02S60" component={HISTORIA02_S60} durationInFrames={HISTORIA02_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{off: 0}} />
      <Composition id="EP012" component={EP012} durationInFrames={EP012_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP012S60" component={EP012_S60} durationInFrames={EP012_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP012ThumbnailVertical" component={EP012Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="HISTORIA01" component={HISTORIA01} durationInFrames={HISTORIA01_FRAMES} fps={FPS} width={1920} height={1080} />
      <Composition id="EP009" component={EP009} durationInFrames={EP009_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP006" component={EP006} durationInFrames={EP006_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP005" component={EP005} durationInFrames={EP005_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP003" component={EP003} durationInFrames={EP003_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP002" component={EP002} durationInFrames={EP002_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP001" component={EP001} durationInFrames={EP001_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP001Thumbnail" component={EP001Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP001ThumbnailVertical" component={EP001Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP002Thumbnail" component={EP002Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP002ThumbnailVertical" component={EP002Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP003Thumbnail" component={EP003Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP003ThumbnailVertical" component={EP003Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP004Thumbnail" component={EP004Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="BoasVindasThumbA" component={BoasVindasThumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{variant: 'A' as const}} />
      <Composition id="BoasVindasThumbB" component={BoasVindasThumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{variant: 'B' as const}} />
      <Composition id="BoasVindasThumbC" component={BoasVindasThumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={{variant: 'C' as const}} />
      <Composition id="EP006Thumbnail" component={EP006Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP006ThumbnailVertical" component={EP006Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CAUSOS001Thumbnail" component={CAUSOS001Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="CAUSOS001ThumbnailVertical" component={CAUSOS001Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CAUSOS002Thumbnail" component={CAUSOS002Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="CAUSOS002ThumbnailVertical" component={CAUSOS002Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="HISTORIA01Thumbnail" component={HISTORIA01Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="HISTORIA01ThumbnailVertical" component={HISTORIA01Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CAUSOS003Thumbnail" component={CAUSOS003Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="CAUSOS003ThumbnailVertical" component={CAUSOS003Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP007Thumbnail" component={EP007Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP007ThumbnailVertical" component={EP007Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS004Thumbnail" component={CAUSOS004Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="CAUSOS004ThumbnailVertical" component={CAUSOS004Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="HISTORIA02Thumbnail" component={HISTORIA02Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="HISTORIA02ThumbnailVertical" component={HISTORIA02Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP010Thumbnail" component={EP010Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP010ThumbnailVertical" component={EP010Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP008Thumbnail" component={EP008Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP008ThumbnailVertical" component={EP008Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS005Thumbnail" component={CAUSOS005Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="CAUSOS005ThumbnailVertical" component={CAUSOS005Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="LONGO02Thumbnail" component={LONGO02Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="LONGO02ThumbnailVertical" component={LONGO02Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP011Thumbnail" component={EP011Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP011ThumbnailVertical" component={EP011Thumbnail} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS003ThumbB" component={CAUSOS003ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS003ThumbC" component={CAUSOS003ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP007ThumbB" component={EP007ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP007ThumbC" component={EP007ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS004ThumbB" component={CAUSOS004ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS004ThumbC" component={CAUSOS004ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP010ThumbB" component={EP010ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP010ThumbC" component={EP010ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP008ThumbB" component={EP008ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP008ThumbC" component={EP008ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS005ThumbB" component={CAUSOS005ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="CAUSOS005ThumbC" component={CAUSOS005ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP011ThumbB" component={EP011ThumbB} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="EP011ThumbC" component={EP011ThumbC} durationInFrames={1} fps={FPS} width={1080} height={1920} />
      <Composition id="HISTORIA02ThumbB" component={HISTORIA02ThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="HISTORIA02ThumbC" component={HISTORIA02ThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="LONGO02ThumbB" component={LONGO02ThumbB} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="LONGO02ThumbC" component={LONGO02ThumbC} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP009Thumbnail" component={EP009Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP009ThumbnailVertical" component={EP009Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP005Thumbnail" component={EP005Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="EP005ThumbnailVertical" component={EP005Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EP004ThumbnailVertical" component={EP004Thumbnail} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="LONGO01Thumbnail" component={LONGO01Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
      <Composition id="StructureTest" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{showGuides: false}} />
      <Composition id="StructureTestHorizontal" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.horizontal.width} height={FORMATS.horizontal.height} defaultProps={{showGuides: false}} />
      <Composition id="StructureTestSafeArea" component={StructureTest} durationInFrames={secondsToFrames(5)} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{showGuides: true}} />
      <Composition id="ZeRaizCharacterTest" component={ZeRaizCharacterTest} durationInFrames={ZE_TEST_DURATION} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="ZeRaizExpressionSheet" component={ZeRaizExpressionSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="ZeRaizPoseSheet" component={ZeRaizPoseSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="SetsTest" component={SetsTest} durationInFrames={SETS_TEST_DURATION} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="SetsTestHorizontal" component={SetsTestHorizontal} durationInFrames={150} fps={FPS} width={FORMATS.horizontal.width} height={FORMATS.horizontal.height} />
      <Composition id="JurecoCharacterTest" component={JurecoCharacterTest} durationInFrames={JURECO_TEST_DURATION} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="JurecoSheet" component={JurecoSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="SrJurosExpressionSheet" component={SrJurosExpressionSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="SrJurosPoseSheet" component={SrJurosPoseSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="CalendarioTest" component={CalendarioTest} durationInFrames={330} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EstanteTest" component={EstanteTest} durationInFrames={200} fps={FPS} width={1920} height={1080} />
      <Composition id="EndCardV" component={EndCard} durationInFrames={110} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="EndCardH" component={EndCard} durationInFrames={110} fps={FPS} width={1920} height={1080} />
      <Composition id="RuaOverview" component={RuaOverview} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="RuaTest" component={RuaTest} durationInFrames={360} fps={FPS} width={1920} height={1080} />
      <Composition id="StyleSheet" component={StyleSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="StyleSheet2" component={StyleSheet2} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="ElencoTeste" component={ElencoTeste} durationInFrames={300} fps={FPS} width={1920} height={1080} />
      <Composition id="CarroTeste" component={CarroTeste} durationInFrames={1} fps={FPS} width={1680} height={940} />
      <Composition id="MuseuTeste" component={MuseuTeste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="AnimTiposTeste" component={AnimTiposTeste} durationInFrames={210} fps={FPS} width={1920} height={1080} />
      <Composition id="Super90Teste" component={Super90Teste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="Coz93Teste" component={Coz93Teste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="GolpeTeste" component={GolpeTeste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="HistoriaAnimTeste" component={HistoriaAnimTeste} durationInFrames={180} fps={FPS} width={1920} height={1080} />
      <Composition id="ExpressoesTeste" component={ExpressoesTeste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="MotionTesteAntes" component={MotionTesteAntes} durationInFrames={300} fps={30} width={1920} height={1080} />
      <Composition id="MotionTesteDepois" component={MotionTesteDepois} durationInFrames={600} fps={60} width={1920} height={1080} />
      <Composition id="GiroAnim" component={GiroAnim} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="EP003S60" component={EP003_S60} durationInFrames={EP003_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP004S60" component={EP004_S60} durationInFrames={EP004_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP005S60" component={EP005_S60} durationInFrames={EP005_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP006S60" component={EP006_S60} durationInFrames={EP006_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="EP009S60" component={EP009_S60} durationInFrames={EP009_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="LONGO01S60" component={LONGO01_S60} durationInFrames={LONGO01_FRAMES} fps={FPS} width={FORMATS.horizontal.width} height={FORMATS.horizontal.height} defaultProps={{off: 0, captions: true}} />
      <Composition id="CAUSOS001S60" component={CAUSOS001_S60} durationInFrames={CAUSOS001_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="CAUSOS002S60" component={CAUSOS002_S60} durationInFrames={CAUSOS002_FRAMES} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} defaultProps={{off: 0}} />
      <Composition id="HISTORIA01S60" component={HISTORIA01_S60} durationInFrames={HISTORIA01_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{off: 0}} />
      <Composition id="BOASVINDASS60" component={BOASVINDAS_S60} durationInFrames={BOASVINDAS_FRAMES} fps={FPS} width={1920} height={1080} defaultProps={{off: 0}} />
      <Composition id="GiroElencoTeste" component={GiroElencoTeste} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="GiroTeste" component={GiroTeste} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="HairSheet" component={HairSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="GripSheet" component={GripSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="WalkSheet" component={WalkSheet} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="ShoppingTest" component={ShoppingTest} durationInFrames={360} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="BochechaTeste" component={BochechaTeste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="FamiliaRaizTeste" component={FamiliaRaizTeste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="ChurrascoTeste" component={ChurrascoTeste} durationInFrames={120} fps={60} width={1080} height={1920} />
      <Composition id="ChurrascoTeste16x9" component={ChurrascoTeste} durationInFrames={240} fps={60} width={1920} height={1080} />
      <Composition id="PrimoPropsTeste" component={PrimoPropsTeste} durationInFrames={1} fps={60} width={1920} height={1080} />
      <Composition id="LojaNatalTeste" component={LojaNatalTeste} durationInFrames={240} fps={60} width={1920} height={1080} />
      <Composition id="LojaNatalTesteVertical" component={LojaNatalTeste} durationInFrames={240} fps={60} width={1080} height={1920} />
      <Composition id="ListaTetoTeste" component={ListaTetoTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="BetoTeste" component={BetoTeste} durationInFrames={300} fps={60} width={1920} height={1080} />
      <Composition id="FirmaTeste" component={FirmaTeste} durationInFrames={600} fps={60} width={1920} height={1080} />
      <Composition id="FirmaTesteVertical" component={FirmaTeste} durationInFrames={300} fps={60} width={1080} height={1920} />
      <Composition id="CarroAppTeste" component={CarroAppTeste} durationInFrames={360} fps={60} width={1920} height={1080} defaultProps={{noite: false}} />
      <Composition id="CarroAppNoite" component={CarroAppTeste} durationInFrames={360} fps={60} width={1920} height={1080} defaultProps={{noite: true}} />
      <Composition id="CarroAppVertical" component={CarroAppTeste} durationInFrames={360} fps={60} width={1080} height={1920} defaultProps={{noite: false}} />
      <Composition id="RendaPropsTeste" component={RendaPropsTeste} durationInFrames={330} fps={60} width={1920} height={1080} />
      <Composition id="MuseuNatalTeste" component={MuseuNatalTeste} durationInFrames={300} fps={60} width={1920} height={1080} />
      <Composition id="MuseuNatalVertical" component={MuseuNatalTeste} durationInFrames={300} fps={60} width={1080} height={1920} />
      <Composition id="PixSalaTeste" component={PixSalaTeste} durationInFrames={240} fps={60} width={1920} height={1080} />
      <Composition id="PixSalaVertical" component={PixSalaTeste} durationInFrames={240} fps={60} width={1080} height={1920} />
      <Composition id="PixTelaTeste" component={PixTelaTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="LondresTeste" component={LondresTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="NovaYorkTeste" component={NovaYorkTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="BolhasPropsTeste" component={BolhasPropsTeste} durationInFrames={300} fps={60} width={1920} height={1080} />
      <Composition id="HolandaTeste" component={HolandaTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="NatalPropsTeste" component={NatalPropsTeste} durationInFrames={330} fps={60} width={1920} height={1080} />
      <Composition id="CeiaTeste" component={CeiaTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="RodoviariaTeste" component={RodoviariaTeste} durationInFrames={360} fps={60} width={1920} height={1080} />
      <Composition id="MaosZoom" component={MaosZoom} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="PeDeMangaPropsTeste" component={PeDeMangaPropsTeste} durationInFrames={300} fps={60} width={1920} height={1080} />
      <Composition id="PeDeMangaTeste" component={PeDeMangaTeste} durationInFrames={360} fps={60} width={1080} height={1920} />
      <Composition id="MaosTeste" component={MaosTeste} durationInFrames={1} fps={FPS} width={1920} height={1080} />
      <Composition id="HandSheet" component={HandSheet} durationInFrames={1} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
      <Composition id="NarrativeKitTest" component={NarrativeKitTest} durationInFrames={KIT_DURATION} fps={FPS} width={FORMATS.vertical.width} height={FORMATS.vertical.height} />
    </>
  );
};
