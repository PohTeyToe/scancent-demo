// Local hours on an ordinary Saturday, expressed in 24-hour Toronto time.
export const cinemas = {
  fox: {
    name:'Fox Theatre', street:'Queen St E', number:2236,
    url:'https://www.foxtheatre.ca/advertising-sponsorships/',
    shops:['beach','xola'],
    spec:'Fox sells a month of pre-shows, with at least three 10-second appearances per screening. Static artwork is 1998 × 1080, PNG or JPG.',
    ask:'Could we buy a ten-second spot for a neighbour before these Saturday films? We’d need to split the monthly schedule.'
  },
  revue: {
    name:'Revue Cinema', street:'Roncesvalles Ave', number:400,
    url:'https://revuecinema.ca/advertise/',
    shops:['roncy','defina'],
    spec:'Revue limits pre-show advertisers and changes the mix monthly. Confirm dates, duration, rates and artwork specs.',
    ask:'Could a Roncesvalles merchant buy a spot next month just for these Saturday films?'
  }
}
const scoop = {
  name:'Ed’s Real Scoop', art:'cone',
  off:1, terms:'two scoops', ends:21, sample:[26,16,5,55],
  pitch:'Could we bring you moviegoers for a second scoop? Tally codes at the till and flag any queue.'
}
export const shops = {
  beach:{...scoop, code:'SCOOP', number:2224, starts:11.5, url:'https://www.edsrealscoop.com/thebeach'},
  roncy:{...scoop, code:'CONE', number:189, starts:11, url:'https://www.edsrealscoop.com/roncesvalles'},
  xola:{name:'Xola', code:'TACO', number:2222, art:'taco',
    off:3, terms:'a taco order', starts:17, ends:22, sample:[16,10,11,60],
    url:'https://www.xolarestaurant.com/',
    pitch:'Could your kitchen take taco orders after the credits? Set a last seating and a table limit before we offer the discount.'},
  defina:{name:'Pizzeria Defina', code:'PIE', number:321, art:'pizza',
    off:4, terms:'a pizza', starts:12, ends:21.5, sample:[22,12,12,65],
    url:'https://pizzeriadefina.com/',
    pitch:'Could a pizza offer bring in moviegoers between rushes? Agree on a walk-in limit and pause the test if waits grow.'}
}
export const time = hour => (Math.floor(hour)%12 || 12)+(hour%1?':30':'')+(hour>=12?' pm':' am')
export function fit(site, hour) {
  return cinemas[site].shops.filter(key => shops[key].starts<=hour && shops[key].ends-hour>=.75)
}
export function tally([uses,extra,margin,fee],off) {
  const unit = Math.round(margin*100)
  const discounts = off*uses*100
  const cost = Math.round(fee*100)+discounts
  const net = extra*unit-cost
  const target = unit ? Math.floor(cost/unit)+1 : Infinity
  return {net, discounts, target}
}
