"""Keep MLB live team keys aligned with the historical catalog."""

from types import MappingProxyType


# Team keys identify team-season rows; franchise keys persist across relocations.
LIVE_TEAM_ALIASES = MappingProxyType({"AZ": "ARI"})
FRANCHISE_BY_TEAM = MappingProxyType({
    "ANA": "ANA", "ATH": "OAK", "CHA": "CHW", "CHN": "CHC", "FLO": "FLA",
    "KCA": "KCR", "LAA": "ANA", "LAN": "LAD", "MIA": "FLA", "MON": "WSN",
    "NYA": "NYY", "NYN": "NYM", "OAK": "OAK", "SDN": "SDP", "SFN": "SFG",
    "SLN": "STL", "TBA": "TBD", "WAS": "WSN",
})


def canonical_team_id(team_id: str) -> str:
    return LIVE_TEAM_ALIASES.get(team_id, team_id)


def canonical_franchise_id(team_id: str) -> str:
    team_id = canonical_team_id(team_id)
    return FRANCHISE_BY_TEAM.get(team_id, team_id)
