import {Episode} from './types';
import {concepts} from './inventory';
import {episode1Strips, episode2Strips, episode3Strips, episode4Strips, episode5Strips, episode6Strips, episode7Strips, episode8Strips, episode9Strips} from './strips';
export const series={id:'gyulwave',title:'귤웨이브',subtitle:'우리 회사의 사정',genre:'드라마 · 창업 · 법정',description:'팔리지 않는 귤로 시작한 세 사람. 첫 계약, 첫 투자, 그리고 처음 마주한 서로의 다른 얼굴. 회사라는 이름 아래, 우리는 어디까지 함께할 수 있을까.',season:1,cover:'/art/cover.webp',sourceName:'회사법_교수님_설명대로_읽기.pdf',sourceId:'libfile_b82ae3934d908191b01d3ebad0f3c3c6'};
const rows:[string,string][]=[
['우리 이름으로','세 사람이 합의한 건 스무 병. 호텔이 일정을 잡은 건 이백 병이었다.'],
['남은 돈의 주인','기부할 것인가, 나눌 것인가. 매출이 생기자 세 사람의 약속이 흔들린다.'],
['누가 빚을 질 것인가','형의 낡은 가게를 넘겨받으라는 제안. 도윤은 계약서에서 자신의 이름을 지운다.'],
['절반으로는 부족해','투자자가 원한 것은 50%가 아니었다. 한 주의 차이가 회사의 관계를 바꾼다.'],
['천 원의 방패','배송 사고가 난 밤, 채권자는 민서의 집 주소를 묻는다.'],
['방패 뒤의 사람','회사 카드로 결제된 사적인 여행. 하은은 장부의 빈칸을 좇는다.'],
['정관 밖의 약속','구호 물품을 보내기로 한 계약. 투자자는 정관에 없는 일이라며 제동을 건다.'],
['통장에 없는 숫자','통장은 비었는데 자본금은 그대로다. 숫자를 바꾸자는 제안이 들어온다.'],
['태어나기 전의 회사','첫 주식을 인수한 날, 민서는 이미 체결된 임대 계약을 발견한다.'],
['네가 한 계약','개업 준비로 산 기계와 저녁에 먹은 과일. 같은 영수증의 주인은 누구인가.'],
['너무 비싼 착즙기','도윤의 친척이 넘긴 설비. 정관에는 그 거래가 적혀 있지 않다.'],
['나중에 승인하면','회사가 된 뒤 다시 사자는 도윤. 하은은 달력과 자본금을 함께 확인한다.'],
['오천 원짜리 이름','투자 제안서의 주식 가격은 세 가지였다. 같은 주식이라고 믿었던 이유가 무너진다.'],
['천 원에 팔겠습니다','현금이 바닥난 귤웨이브. 액면가 아래로 신주를 발행하자는 제안이 온다.'],
['목소리의 가격','배당을 먼저 받는 대신 표를 포기하라는 제안. 민서는 수익보다 목소리가 두렵다.'],
['나가는 방법','도윤에게 돈이 필요해졌다. 회사 통장에서 투자금을 빼면 안 되는 이유.'],
['이름 없는 주주','주권도 대금도 건넸다. 그런데 총회 명단에 새 주주의 이름은 없다.'],
['문을 열 세 퍼센트','아무도 회의를 열어주지 않는다. 하은은 흩어진 주식을 모으기 시작한다.'],
['열흘 전의 편지','누군가 받지 못한 소집통지. 결론을 서두른 총회가 다시 흔들린다.'],
['같은 배에 탄 사람들','명함을 내려놓고, 책임을 받아들이는 사람들. 세 사람은 다시 회사의 문을 연다.']
];
export const episodes:Episode[]=rows.map(([title,teaser],index)=>({id:index+1,title,teaser,plannedPanels:30,status:index===0?'preview':'draft',panels:[],strips:[],conceptIds:concepts.filter(c=>c.episode===index+1).map(c=>c.id)}));
episodes[0].strips=episode1Strips;
episodes[0].status='published';
// 작화 파일을 검수한 뒤에만 strips에 등록하고, 모든 컷·대조 검수가 끝난 뒤에만 published로 전환한다.

episodes[1].strips = episode2Strips;
episodes[1].status = 'published';
episodes[2].strips = episode3Strips;
episodes[2].status = 'published';
episodes[3].strips = episode4Strips;
episodes[3].status = 'published';
episodes[4].strips = episode5Strips;
episodes[4].status = 'published';

episodes[5].strips = episode6Strips;
episodes[5].status = 'published';
episodes[5].plannedPanels = 31;

episodes[6].strips = episode7Strips;
episodes[6].status = 'published';
episodes[6].plannedPanels = 28;

episodes[7].strips = episode8Strips;
episodes[7].status = 'published';
episodes[7].plannedPanels = 26;

episodes[8].strips = episode9Strips;
episodes[8].status = 'published';
episodes[8].plannedPanels = 26;
